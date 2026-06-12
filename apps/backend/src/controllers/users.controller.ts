import { getAuth } from "@clerk/express";
import type { Request, Response } from "express";
import { z } from "zod";

import { AppError } from "../middleware/error.middleware.js";
import { User } from "../models/user.model.js";

const updateProfileSchema = z.object({
  name: z.string().min(2).max(80).optional(),
  phone: z.string().optional(),
  bio: z.string().max(500).optional(),
  skills: z.array(z.string()).optional(),
  isAvailable: z.boolean().optional(),
  serviceArea: z.string().optional(),
  address: z.string().optional(),
});

export async function getProfile(req: Request, res: Response) {
  const { userId } = getAuth(req);
  const user = await User.findOne({ clerkId: userId }).select("-__v");

  if (!user) {
    throw new AppError("User not found", 404, "NOT_FOUND");
  }

  res.json({ success: true, data: user });
}

export async function updateProfile(req: Request, res: Response) {
  const { userId } = getAuth(req);

  const parsed = updateProfileSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new AppError(parsed.error.message, 400, "VALIDATION_ERROR");
  }

  const user = await User.findOneAndUpdate({ clerkId: userId }, parsed.data, {
    new: true,
    select: "-__v",
  });

  if (!user) {
    throw new AppError("User not found", 404, "NOT_FOUND");
  }

  res.json({ success: true, data: user });
}

export async function getWorkerById(req: Request, res: Response) {
  const user = await User.findById(req.params["id"])
    .where("role", "worker")
    .select("name avatarUrl bio skills averageRating totalReviews isAvailable serviceArea");

  if (!user) {
    throw new AppError("Worker not found", 404, "NOT_FOUND");
  }

  res.json({ success: true, data: user });
}
