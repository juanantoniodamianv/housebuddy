import { Schema, Types, model, type Document } from "mongoose";

import type { BookingStatus } from "@housebuddy/shared";

export interface IBookingReview {
  rating: number;
  comment?: string;
  createdAt: Date;
}

export interface IBooking extends Document {
  serviceId: Types.ObjectId;
  clientId: Types.ObjectId;
  workerId: Types.ObjectId;
  status: BookingStatus;
  scheduledAt: Date;
  address: string;
  notes?: string;
  totalPrice: number;
  currency: string;
  review?: IBookingReview;
}

const bookingSchema = new Schema<IBooking>(
  {
    serviceId: { type: Schema.Types.ObjectId, ref: "Service", required: true },
    clientId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    workerId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected", "in_progress", "completed", "cancelled"],
      default: "pending",
      index: true,
    },
    scheduledAt: { type: Date, required: true },
    address: { type: String, required: true },
    notes: String,
    totalPrice: { type: Number, required: true, min: 0 },
    currency: { type: String, default: "USD" },
    review: {
      rating: { type: Number, min: 1, max: 5 },
      comment: String,
      createdAt: Date,
    },
  },
  { timestamps: true },
);

export const Booking = model<IBooking>("Booking", bookingSchema);
