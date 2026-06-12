import { Schema, model, type Document } from "mongoose";

import type { UserRole } from "@housebuddy/shared";

export interface IUser extends Document {
  clerkId: string;
  email: string;
  name: string;
  avatarUrl?: string;
  role: UserRole;
  phone?: string;
  bio?: string;
  skills: string[];
  averageRating: number;
  totalReviews: number;
  isAvailable: boolean;
  serviceArea?: string;
  address?: string;
}

const userSchema = new Schema<IUser>(
  {
    clerkId: { type: String, required: true, unique: true, index: true },
    email: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    avatarUrl: String,
    role: { type: String, enum: ["client", "worker"], required: true },
    phone: String,
    bio: String,
    skills: { type: [String], default: [] },
    averageRating: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 },
    isAvailable: { type: Boolean, default: true },
    serviceArea: String,
    address: String,
  },
  { timestamps: true },
);

export const User = model<IUser>("User", userSchema);
