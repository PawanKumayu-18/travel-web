import express from "express";

import {
  getBookingPage,
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
  getAllBookings,
  deleteBooking,
} from "../controllers/bookingController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// =====================================================
// CREATE BOOKING
// =====================================================

router.post("/", protect, createBooking);

// =====================================================
// MY BOOKINGS
// IMPORTANT: before /:id
// =====================================================

router.get(
  "/my-bookings",
  protect,
  getMyBookings
);

// =====================================================
// GET BOOKING BY ID
// =====================================================

router.get(
  "/:id",
  protect,
  getBookingById
);

// =====================================================
// CANCEL BOOKING
// =====================================================

router.patch(
  "/:id/cancel",
  protect,
  cancelBooking
);

// =====================================================
// OLD SERVER-SIDE PAGE
// =====================================================

router.get("/", getBookingPage);

export default router;