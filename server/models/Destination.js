import mongoose from "mongoose";

const destinationSchema = new mongoose.Schema(
  {
    // ================= BASIC INFO =================

    name: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    state: {
      type: String,
      required: true,
      trim: true,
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

    // ================= LOCATION =================

    coordinates: {
      lat: {
        type: Number,
      },
      lng: {
        type: Number,
      },
    },

    // ================= CONTENT =================

    description: {
      type: String,
      trim: true,
    },

    shortDescription: {
      type: String,
      trim: true,
    },

    whyVisit: {
      type: String,
      trim: true,
    },

    beauty: {
      type: String,
      trim: true,
    },

    importance: {
      type: String,
      trim: true,
    },

    // ================= TRAVEL INFO =================

    bestTime: {
      type: String,
      trim: true,
    },

    idealDuration: {
      type: String,
      trim: true,
    },

    idealFor: [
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

    highlights: [
      {
        type: String,
        trim: true,
      },
    ],

    placesToVisit: [
      {
        type: String,
        trim: true,
      },
    ],

    travelTips: [
      {
        type: String,
        trim: true,
      },
    ],

    // ================= PRICING =================

    rating: {
      type: Number,
      default: 4.5,
      min: 0,
      max: 5,
    },

    packages: {
      type: Number,
      default: 0,
    },

    startPrice: {
      type: Number,
      required: true,
    },

    averageBudget: {
      type: Number,
    },

    // ================= VISUAL =================

    gradient: {
      type: String,
      default:
        "linear-gradient(135deg, #1a3a5c, #0e6ba8)",
    },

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

    // ================= STATUS =================

    isPopular: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Destination",
  destinationSchema
);