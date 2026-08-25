import express from "express";

import {
  getContactPage,
  submitContact,
} from "../controllers/contactController.js";

import {
  getAllReviews,
  submitReview,
} from "../controllers/reviewController.js";

const router = express.Router();

// =====================================================
// CONTACT
// =====================================================

router.get("/contact", getContactPage);

router.post("/contact", submitContact);

// =====================================================
// REVIEWS
// =====================================================

router.get("/reviews", getAllReviews);

router.post("/reviews", submitReview);

export default router;