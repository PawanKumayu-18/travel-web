import mongoose from "mongoose";

const itinerarySchema = new mongoose.Schema(
  {
    day: {
      type: Number,
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

const packageSchema = new mongoose.Schema(
  {
    // =====================================================
    // BASIC INFO
    // =====================================================

    name: {
      type: String,
      required: true,
      trim: true,
    },

    destination: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Destination",
      required: true,
    },

    category: {
      type: String,
      enum: [
        "beach",
        "adventure",
        "nature",
        "heritage",
        "honeymoon",
      ],
      required: true,
    },

    // =====================================================
    // TRIP INFO
    // =====================================================

    duration: {
      type: String,
      required: true,
      trim: true,
    },

    groupSize: {
      type: String,
      default: "2-10 Travellers",
      trim: true,
    },

    // =====================================================
    // PRICING
    // =====================================================

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    originalPrice: {
      type: Number,
      min: 0,
    },

    // =====================================================
    // RATINGS / BOOKINGS
    // =====================================================

    rating: {
      type: Number,
      default: 4.5,
      min: 0,
      max: 5,
    },

    reviewsCount: {
      type: Number,
      default: 0,
    },

    bookings: {
      type: Number,
      default: 0,
    },

    // =====================================================
    // CONTENT
    // =====================================================

    shortDescription: {
      type: String,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
    },

    highlights: [
      {
        type: String,
        trim: true,
      },
    ],

    activities: [
      {
        type: String,
        trim: true,
      },
    ],

    includes: [
      {
        type: String,
        trim: true,
      },
    ],

    excludes: [
      {
        type: String,
        trim: true,
      },
    ],

    itinerary: [itinerarySchema],

    // =====================================================
    // VISUAL
    // =====================================================

    image: {
      type: String,
      default: "",
      trim: true,
    },

    gallery: [
      {
        type: String,
        trim: true,
      },
    ],

    gradient: {
      type: String,
      default:
        "linear-gradient(135deg,#1a3a5c,#0e6ba8)",
    },

    // =====================================================
    // STATUS
    // =====================================================

    isPopular: {
      type: Boolean,
      default: false,
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Package", packageSchema);