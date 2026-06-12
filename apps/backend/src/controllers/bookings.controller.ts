import { getAuth } from "@clerk/express";
import type { Request, Response } from "express";
import { z } from "zod";

import { AppError } from "../middleware/error.middleware.js";
import { Booking } from "../models/booking.model.js";
import { Service } from "../models/service.model.js";
import { User } from "../models/user.model.js";

const createBookingSchema = z.object({
  serviceId: z.string(),
  scheduledAt: z.string().datetime(),
  address: z.string().min(5),
  notes: z.string().max(500).optional(),
});

const reviewSchema = z.object({
  rating: z.number().int().min(1).max(5),
  comment: z.string().max(500).optional(),
});

export async function listBookings(req: Request, res: Response) {
  const { userId } = getAuth(req);
  const user = await User.findOne({ clerkId: userId });

  if (!user) {
    throw new AppError("User not found", 404, "NOT_FOUND");
  }

  const filter =
    user.role === "client" ? { clientId: user._id } : { workerId: user._id };

  const bookings = await Booking.find(filter)
    .sort({ createdAt: -1 })
    .populate("serviceId", "title category price pricingType")
    .populate("clientId", "name avatarUrl")
    .populate("workerId", "name avatarUrl");

  res.json({ success: true, data: bookings });
}

export async function createBooking(req: Request, res: Response) {
  const { userId } = getAuth(req);
  const client = await User.findOne({ clerkId: userId });

  if (!client || client.role !== "client") {
    throw new AppError("Only clients can create bookings", 403, "FORBIDDEN");
  }

  const parsed = createBookingSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new AppError(parsed.error.message, 400, "VALIDATION_ERROR");
  }

  const service = await Service.findById(parsed.data.serviceId);
  if (!service?.isActive) {
    throw new AppError("Service not found or unavailable", 404, "NOT_FOUND");
  }

  const booking = await Booking.create({
    ...parsed.data,
    clientId: client._id,
    workerId: service.workerId,
    totalPrice: service.price,
    currency: service.currency,
  });

  res.status(201).json({ success: true, data: booking });
}

export async function updateBookingStatus(req: Request, res: Response) {
  const { userId } = getAuth(req);
  const user = await User.findOne({ clerkId: userId });

  const booking = await Booking.findById(req.params["id"]);
  if (!booking) {
    throw new AppError("Booking not found", 404, "NOT_FOUND");
  }

  const isWorker = booking.workerId.toString() === user?._id?.toString();
  const isClient = booking.clientId.toString() === user?._id?.toString();

  if (!isWorker && !isClient) {
    throw new AppError("Not authorized", 403, "FORBIDDEN");
  }

  const { status } = req.body as { status: string };

  const workerAllowed = ["accepted", "rejected", "in_progress", "completed"];
  const clientAllowed = ["cancelled"];

  if (isWorker && !workerAllowed.includes(status)) {
    throw new AppError("Invalid status transition", 400, "INVALID_STATUS");
  }
  if (isClient && !clientAllowed.includes(status)) {
    throw new AppError("Invalid status transition", 400, "INVALID_STATUS");
  }

  booking.status = status as typeof booking.status;
  await booking.save();

  res.json({ success: true, data: booking });
}

export async function addReview(req: Request, res: Response) {
  const { userId } = getAuth(req);
  const client = await User.findOne({ clerkId: userId });

  const booking = await Booking.findById(req.params["id"]);
  if (!booking) {
    throw new AppError("Booking not found", 404, "NOT_FOUND");
  }

  if (booking.clientId.toString() !== client?._id?.toString()) {
    throw new AppError("Only the client can leave a review", 403, "FORBIDDEN");
  }

  if (booking.status !== "completed") {
    throw new AppError("Can only review completed bookings", 400, "INVALID_STATUS");
  }

  if (booking.review) {
    throw new AppError("This booking has already been reviewed", 409, "ALREADY_REVIEWED");
  }

  const parsed = reviewSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new AppError(parsed.error.message, 400, "VALIDATION_ERROR");
  }

  booking.review = { ...parsed.data, createdAt: new Date() };
  await booking.save();

  await User.findByIdAndUpdate(booking.workerId, {
    $inc: { totalReviews: 1 },
  });

  res.json({ success: true, data: booking });
}
