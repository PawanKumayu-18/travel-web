import Review from "../models/Review.js";

// =====================================================
// GET ALL APPROVED REVIEWS
// Used by EJS reviews page
// GET /reviews
// =====================================================

export const getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      status: "approved",
    }).sort({
      createdAt: -1,
    });

    res.render("reviews", {
      title: "Reviews",
      reviews,
    });
  } catch (err) {
    console.error("Get all reviews error:", err);

    res.render("error", {
      title: "Error",
      message: err.message,
    });
  }
};

// =====================================================
// SUBMIT REVIEW
// Used by existing EJS review form
// POST /reviews
// =====================================================

export const submitReview = async (req, res) => {
  try {
    const {
      name,
      destination,
      title,
      review,
      rating,
    } = req.body;

    if (
      !name ||
      !destination ||
      !title ||
      !review ||
      !rating
    ) {
      return res.redirect("/reviews");
    }

    await Review.create({
      user: req.user?._id,
      name,
      destination,
      title,
      review,
      rating: parseInt(rating, 10),
      status: "pending",
    });

    res.redirect("/reviews");
  } catch (err) {
    console.error("Review error:", err);

    res.redirect("/reviews");
  }
};

// =====================================================
// GET REVIEWS FOR PACKAGE
// React API
// GET /api/packages/:packageId/reviews
// =====================================================

export const getReviewsForPackage = async (req, res) => {
  try {
    const { packageId } = req.params;

    const reviews = await Review.find({
      package: packageId,
      status: "approved",
    })
      .populate("user", "name")
      .sort({
        createdAt: -1,
      });

    res.json({
      success: true,
      reviews,
    });
  } catch (err) {
    console.error("Get package reviews error:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// =====================================================
// ADD REVIEW FOR PACKAGE
// React API
// POST /api/packages/:packageId/reviews
// =====================================================

export const addReviewForPackage = async (req, res) => {
  try {
    const { packageId } = req.params;

    const {
      rating,
      comment,
      title,
    } = req.body;

    if (!rating || !comment) {
      return res.status(400).json({
        success: false,
        message: "Rating and comment are required",
      });
    }

    const review = await Review.create({
      package: packageId,
      user: req.user?._id,

      // Existing fields bhi preserve
      name: req.user?.name || req.body.name || "Traveller",

      destination:
        req.body.destination || "",

      title:
        title || "Package Review",

      review: comment,

      rating: parseInt(rating, 10),

      status: "pending",
    });

    res.status(201).json({
      success: true,
      message: "Review submitted successfully",
      review,
    });
  } catch (err) {
    console.error("Add package review error:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// =====================================================
// ADMIN — GET ALL REVIEWS
// =====================================================

export const adminGetAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .sort({
        createdAt: -1,
      });

    res.json({
      success: true,
      reviews,
    });
  } catch (err) {
    console.error("Admin get reviews error:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// =====================================================
// ADMIN — APPROVE REVIEW
// =====================================================

export const approveReview = async (req, res) => {
  try {
    await Review.findByIdAndUpdate(
      req.params.id,
      {
        status: "approved",
      }
    );

    res.redirect("/admin");
  } catch (err) {
    console.error("Approve review error:", err);

    res.render("error", {
      title: "Error",
      message: err.message,
    });
  }
};

// =====================================================
// ADMIN — DELETE REVIEW
// =====================================================

export const deleteReview = async (req, res) => {
  try {
    await Review.findByIdAndDelete(
      req.params.id
    );

    res.redirect("/admin");
  } catch (err) {
    console.error("Delete review error:", err);

    res.render("error", {
      title: "Error",
      message: err.message,
    });
  }
};