import { Router } from "express";

import {
  addReview,
  createBooking,
  listBookings,
  updateBookingStatus,
} from "../controllers/bookings.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

export const bookingRouter = Router();

bookingRouter.use(requireAuth);

bookingRouter.get("/", listBookings);
bookingRouter.post("/", createBooking);
bookingRouter.patch("/:id/status", updateBookingStatus);
bookingRouter.post("/:id/review", addReview);
