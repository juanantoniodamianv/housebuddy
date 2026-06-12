export type BookingStatus =
  | "pending"
  | "accepted"
  | "rejected"
  | "in_progress"
  | "completed"
  | "cancelled";

export interface Booking {
  id: string;
  serviceId: string;
  clientId: string;
  workerId: string;
  status: BookingStatus;
  scheduledAt: string;
  address: string;
  notes?: string;
  totalPrice: number;
  currency: string;
  review?: BookingReview;
  createdAt: string;
  updatedAt: string;
}

export interface BookingReview {
  rating: number;
  comment?: string;
  createdAt: string;
}

export interface CreateBookingDto {
  serviceId: string;
  scheduledAt: string;
  address: string;
  notes?: string;
}
