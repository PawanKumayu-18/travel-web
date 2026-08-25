import Package from "../models/Package.js";

// =====================================================
// GET ALL PACKAGES
// GET /api/packages
// =====================================================

export const getAllPackages = async (req, res) => {
  try {
    const {
      category,
      dest,
      destination,
      sort,
    } = req.query;

    const filter = {};

    // Category
    if (category) {
      filter.category = category;
    }

    // Destination name search
    if (dest) {
      const destinations = await import("../models/Destination.js");

      const Destination = destinations.default;

      const matchedDestinations = await Destination.find({
        name: new RegExp(dest, "i"),
      }).select("_id");

      filter.destination = {
        $in: matchedDestinations.map((item) => item._id),
      };
    }

    // Destination ID
    if (
      destination &&
      destination !== "undefined" &&
      destination !== "null"
    ) {
      filter.destination = destination;
    }

    // Sorting
    let sortOption = {
      isPopular: -1,
      rating: -1,
    };

    if (sort === "price") {
      sortOption = {
        price: 1,
      };
    }

    if (sort === "-price") {
      sortOption = {
        price: -1,
      };
    }

    if (sort === "-bookings") {
      sortOption = {
        bookings: -1,
        rating: -1,
      };
    }

    const packages = await Package.find(filter)
      .populate("destination")
      .sort(sortOption);

    res.json({
      success: true,
      packages,
    });
  } catch (err) {
    console.error("Get all packages error:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// =====================================================
// GET PACKAGE BY ID
// GET /api/packages/:id
// =====================================================

export const getPackageById = async (req, res) => {
  try {
    const { id } = req.params;

    const pkg = await Package.findById(id).populate(
      "destination"
    );

    if (!pkg) {
      return res.status(404).json({
        success: false,
        message: "Package not found",
      });
    }

    res.json({
      success: true,
      package: pkg,
    });
  } catch (err) {
    console.error("Get package by ID error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid package ID",
      });
    }

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// =====================================================
// GET POPULAR PACKAGES
// =====================================================

export const getPopularPackages = async () => {
  try {
    return await Package.find({
      isPopular: true,
    })
      .populate("destination")
      .sort({
        rating: -1,
      })
      .limit(3);
  } catch (err) {
    console.error("Get popular packages error:", err);

    return [];
  }
};