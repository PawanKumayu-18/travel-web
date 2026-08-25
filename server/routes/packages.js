import express from "express";

import {
  getAllPackages,
  getPackageById,
} from "../controllers/packageController.js";

import {
  getReviewsForPackage,
  addReviewForPackage,
} from "../controllers/reviewController.js";

const router = express.Router();

// =====================================================
// ALL PACKAGES
// GET /api/packages
// =====================================================

router.get("/", getAllPackages);

// =====================================================
// PACKAGE REVIEWS
// GET /api/packages/:packageId/reviews
// POST /api/packages/:packageId/reviews
// =====================================================

router.get(
  "/:packageId/reviews",
  getReviewsForPackage
);

router.post(
  "/:packageId/reviews",
  addReviewForPackage
);

// =====================================================
// PACKAGE BY ID
// GET /api/packages/:id
// =====================================================

router.get("/:id", getPackageById);

export default router;