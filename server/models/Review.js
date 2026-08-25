import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    // User who submitted the review
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    // Package this review belongs to
    package: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Package",
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    destination: {
      type: String,
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    review: {
      type: String,
      required: true,
    },

    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },

    category: {
      type: String,
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Review", reviewSchema);