import Booking from "../models/Booking.js";
import Package from "../models/Package.js";

// =====================================================
// SHOW BOOKING PAGE
// =====================================================

export const getBookingPage = async (req, res) => {
  try {
    res.json({
      success: true,
      message: "Booking API is working",
    });
  } catch (err) {
    console.error("Get booking page error:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// =====================================================
// CREATE BOOKING
// POST /api/booking
// =====================================================

export const createBooking = async (req, res) => {
  try {
    const {
      packageId,
      fullName,
      email,
      phone,
      travelDate,
      travelers,
      notes,
    } = req.body;

    // -------------------------------------------------
    // Authentication
    // -------------------------------------------------

    if (!req.user?._id) {
      return res.status(401).json({
        success: false,
        message: "Please login before booking.",
      });
    }

    // -------------------------------------------------
    // Validation
    // -------------------------------------------------

    if (!packageId) {
      return res.status(400).json({
        success: false,
        message: "Package is required.",
      });
    }

    if (!fullName || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: "Name, email and phone are required.",
      });
    }

    if (!travelDate) {
      return res.status(400).json({
        success: false,
        message: "Travel date is required.",
      });
    }

    const travelerCount = Number(travelers);

    if (!Number.isInteger(travelerCount) || travelerCount < 1) {
      return res.status(400).json({
        success: false,
        message: "At least one traveller is required.",
      });
    }

    // -------------------------------------------------
    // Find package
    // -------------------------------------------------

    const pkg = await Package.findById(packageId);

    if (!pkg) {
      return res.status(404).json({
        success: false,
        message: "Package not found.",
      });
    }

    // -------------------------------------------------
    // Calculate dates
    // -------------------------------------------------

    const checkin = new Date(travelDate);

    if (Number.isNaN(checkin.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid travel date.",
      });
    }

    // Package duration se days nikalo
    const durationMatch = String(pkg.duration).match(/\d+/);

    const durationDays = durationMatch
      ? Number(durationMatch[0])
      : 1;

    const checkout = new Date(checkin);

    checkout.setDate(
      checkout.getDate() + durationDays
    );

    // -------------------------------------------------
    // Calculate amount
    // -------------------------------------------------

    const totalAmount =
      Number(pkg.price) * travelerCount;

    // -------------------------------------------------
    // Create booking
    // -------------------------------------------------

    const booking = await Booking.create({
      user: req.user._id,

      package: pkg._id,

      name: fullName,

      email: email.toLowerCase(),

      phone,

      checkin,

      checkout,

      adults: travelerCount,

      children: 0,

      totalAmount,

      payment: "upi",

      requests: notes || "",

      status: "pending",
    });

    // -------------------------------------------------
    // Response
    // -------------------------------------------------

    const populatedBooking =
      await Booking.findById(booking._id)
        .populate("package", "name title destination price duration image");

    return res.status(201).json({
      success: true,
      message: "Booking created successfully.",
      booking: populatedBooking,
    });

  } catch (err) {
    console.error("Booking error:", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Could not create booking.",
    });
  }
};

// =====================================================
// GET MY BOOKINGS
// GET /api/booking/my-bookings
// =====================================================

export const getMyBookings = async (req, res) => {
  try {
    if (!req.user?._id) {
      return res.status(401).json({
        success: false,
        message: "Please login.",
      });
    }

    const bookings = await Booking.find({
      user: req.user._id,
    })
      .populate(
        "package",
        "name title destination price duration image"
      )
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      bookings,
    });
  } catch (err) {
    console.error("Get my bookings error:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// =====================================================
// GET BOOKING BY ID
// GET /api/booking/:id
// =====================================================

export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate(
        "package",
        "name title destination price duration image"
      )
      .populate("user", "name email phone");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    // User sirf apni booking dekh sake
    if (
      req.user.role !== "admin" &&
      booking.user._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to view this booking.",
      });
    }

    res.json({
      success: true,
      booking,
    });
  } catch (err) {
    console.error("Get booking error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID.",
      });
    }

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// =====================================================
// CANCEL BOOKING
// PATCH /api/booking/:id/cancel
// =====================================================

export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    if (
      req.user.role !== "admin" &&
      booking.user.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "You cannot cancel this booking.",
      });
    }

    if (booking.status === "cancelled") {
      return res.status(400).json({
        success: false,
        message: "Booking is already cancelled.",
      });
    }

    booking.status = "cancelled";

    await booking.save();

    res.json({
      success: true,
      message: "Booking cancelled successfully.",
      booking,
    });
  } catch (err) {
    console.error("Cancel booking error:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// =====================================================
// ADMIN - GET ALL BOOKINGS
// =====================================================

export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email phone")
      .populate(
        "package",
        "name title destination price duration"
      )
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      bookings,
    });
  } catch (err) {
    console.error("Get all bookings error:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// =====================================================
// ADMIN - DELETE BOOKING
// =====================================================

export const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(
      req.params.id
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    res.json({
      success: true,
      message: "Booking deleted successfully.",
    });
  } catch (err) {
    console.error("Delete booking error:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};