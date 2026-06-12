import { getAuth } from "@clerk/express";
import type { Request, Response } from "express";
import { z } from "zod";

import { AppError } from "../middleware/error.middleware.js";
import { Service } from "../models/service.model.js";
import { User } from "../models/user.model.js";

const createServiceSchema = z.object({
  title: z.string().min(3).max(100),
  description: z.string().min(10).max(1000),
  category: z.enum(["cleaning", "plumbing", "electrical", "painting", "gardening", "moving", "carpentry", "other"]),
  pricingType: z.enum(["hourly", "fixed"]),
  price: z.number().positive(),
  estimatedDuration: z.number().positive().optional(),
});

export async function listServices(req: Request, res: Response) {
  const { q, category, page = "1", limit = "20" } = req.query as Record<string, string>;

  const filter: Record<string, unknown> = { isActive: true };
  if (category) filter["category"] = category;
  if (q) filter["$text"] = { $search: q };

  const pageNum = Math.max(1, parseInt(page, 10));
  const limitNum = Math.min(50, parseInt(limit, 10));
  const skip = (pageNum - 1) * limitNum;

  const [data, total] = await Promise.all([
    Service.find(filter).skip(skip).limit(limitNum).populate("workerId", "name avatarUrl averageRating"),
    Service.countDocuments(filter),
  ]);

  res.json({
    success: true,
    data,
    pagination: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) },
  });
}

export async function getService(req: Request, res: Response) {
  const service = await Service.findById(req.params["id"]).populate("workerId", "name avatarUrl averageRating bio");

  if (!service) {
    throw new AppError("Service not found", 404, "NOT_FOUND");
  }

  res.json({ success: true, data: service });
}

export async function createService(req: Request, res: Response) {
  const { userId } = getAuth(req);
  const worker = await User.findOne({ clerkId: userId });

  if (!worker || worker.role !== "worker") {
    throw new AppError("Only workers can create services", 403, "FORBIDDEN");
  }

  const parsed = createServiceSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new AppError(parsed.error.message, 400, "VALIDATION_ERROR");
  }

  const service = await Service.create({ ...parsed.data, workerId: worker._id });

  res.status(201).json({ success: true, data: service });
}

export async function updateService(req: Request, res: Response) {
  const { userId } = getAuth(req);
  const worker = await User.findOne({ clerkId: userId });

  const service = await Service.findById(req.params["id"]);

  if (!service) {
    throw new AppError("Service not found", 404, "NOT_FOUND");
  }

  if (service.workerId.toString() !== worker?._id?.toString()) {
    throw new AppError("Not authorized to update this service", 403, "FORBIDDEN");
  }

  const parsed = createServiceSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    throw new AppError(parsed.error.message, 400, "VALIDATION_ERROR");
  }

  Object.assign(service, parsed.data);
  await service.save();

  res.json({ success: true, data: service });
}

export async function deleteService(req: Request, res: Response) {
  const { userId } = getAuth(req);
  const worker = await User.findOne({ clerkId: userId });

  const service = await Service.findById(req.params["id"]);

  if (!service) {
    throw new AppError("Service not found", 404, "NOT_FOUND");
  }

  if (service.workerId.toString() !== worker?._id?.toString()) {
    throw new AppError("Not authorized to delete this service", 403, "FORBIDDEN");
  }

  await service.deleteOne();

  res.json({ success: true, data: null, message: "Service deleted" });
}
