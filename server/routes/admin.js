import express from "express";
import { getDashboard, getAllUsers, deleteUser } from "../controllers/adminController.js";
import { getAllBookings, deleteBooking }          from "../controllers/bookingController.js";
import { approveReview, deleteReview }           from "../controllers/reviewController.js";

const router = express.Router();

router.get("/",                      getDashboard);
router.get("/users",                 getAllUsers);
router.delete("/users/:id",          deleteUser);
router.get("/bookings",              getAllBookings);
router.delete("/bookings/:id",       deleteBooking);
router.patch("/reviews/:id/approve", approveReview);
router.delete("/reviews/:id",        deleteReview);

export default router;