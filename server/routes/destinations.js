import express from "express";
import mongoose from "mongoose";
import Destination from "../models/Destination.js";

const router = express.Router();

// =====================================================
// ALL DESTINATIONS API
// GET /api/destinations
// =====================================================

router.get("/", async (req, res) => {
  try {
    const { category } = req.query;

    const filter = category ? { category } : {};

    const destinations = await Destination.find(filter)
      .sort({ isPopular: -1, rating: -1 });

    res.json({
      success: true,
      destinations,
    });
  } catch (err) {
    console.error("Get destinations error:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// =====================================================
// NEARBY DESTINATIONS API
// GET /api/destinations/nearby
// =====================================================

router.get("/nearby", async (req, res) => {
  try {
    const { lat, lng, limit = 6 } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({
        success: false,
        message: "Location nahi mili!",
      });
    }

    const userLat = parseFloat(lat);
    const userLng = parseFloat(lng);

    let resultLimit = parseInt(limit, 10);

    if (Number.isNaN(userLat) || Number.isNaN(userLng)) {
      return res.status(400).json({
        success: false,
        message: "Invalid latitude or longitude!",
      });
    }

    if (Number.isNaN(resultLimit) || resultLimit <= 0) {
      resultLimit = 6;
    }

    // =================================================
    // FETCH DESTINATIONS WITH COORDINATES
    // =================================================

    const all = await Destination.find({
      "coordinates.lat": { $exists: true },
      "coordinates.lng": { $exists: true },
    });

    // =================================================
    // HAVERSINE DISTANCE
    // =================================================

    function getDistance(lat1, lng1, lat2, lng2) {
      const R = 6371;

      const dLat = ((lat2 - lat1) * Math.PI) / 180;
      const dLng = ((lng2 - lng1) * Math.PI) / 180;

      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) *
          Math.cos((lat2 * Math.PI) / 180) *
          Math.sin(dLng / 2) *
          Math.sin(dLng / 2);

      const c =
        2 *
        Math.atan2(
          Math.sqrt(a),
          Math.sqrt(1 - a)
        );

      return Math.round(R * c);
    }

    // =================================================
    // ADD DISTANCE
    // =================================================

    const withDistance = all.map((dest) => ({
      ...dest.toObject(),

      distance: getDistance(
        userLat,
        userLng,
        dest.coordinates.lat,
        dest.coordinates.lng
      ),
    }));

    // Nearest first
    withDistance.sort(
      (a, b) => a.distance - b.distance
    );

    res.json({
      success: true,
      destinations: withDistance.slice(0, resultLimit),
    });
  } catch (err) {
    console.error(
      "Nearby destinations error:",
      err
    );

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// =====================================================
// DESTINATION BY ID
// GET /api/destinations/:id
// =====================================================

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Invalid ObjectId check
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid destination ID",
      });
    }

    const destination =
      await Destination.findById(id);

    if (!destination) {
      return res.status(404).json({
        success: false,
        message: "Destination not found",
      });
    }

    res.json({
      success: true,
      destination,
    });
  } catch (err) {
    console.error(
      "Get destination by ID error:",
      err
    );

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

export default router;