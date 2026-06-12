import { Schema, Types, model, type Document } from "mongoose";

import type { PricingType, ServiceCategory } from "@housebuddy/shared";

export interface IService extends Document {
  workerId: Types.ObjectId;
  title: string;
  description: string;
  category: ServiceCategory;
  pricingType: PricingType;
  price: number;
  currency: string;
  estimatedDuration?: number;
  images: string[];
  isActive: boolean;
}

const serviceSchema = new Schema<IService>(
  {
    workerId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ["cleaning", "plumbing", "electrical", "painting", "gardening", "moving", "carpentry", "other"],
      required: true,
      index: true,
    },
    pricingType: { type: String, enum: ["hourly", "fixed"], required: true },
    price: { type: Number, required: true, min: 0 },
    currency: { type: String, default: "USD" },
    estimatedDuration: Number,
    images: { type: [String], default: [] },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

serviceSchema.index({ title: "text", description: "text" });

export const Service = model<IService>("Service", serviceSchema);
