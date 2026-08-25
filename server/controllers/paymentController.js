import Payment from "../models/Payment.js";
import Booking from "../models/Booking.js";

// =====================================================
// CREATE PAYMENT ORDER
// POST /api/payment/create-order
// =====================================================

export const createPaymentOrder = async (req, res) => {
  try {
    const { bookingId } = req.body;

    if (!req.user?._id) {
      return res.status(401).json({
        success: false,
        message: "Please login before payment.",
      });
    }

    if (!bookingId) {
      return res.status(400).json({
        success: false,
        message: "Booking ID is required.",
      });
    }

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    if (
      booking.user.toString() !==
      req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "You cannot pay for this booking.",
      });
    }

    if (booking.status === "cancelled") {
      return res.status(400).json({
        success: false,
        message: "This booking has been cancelled.",
      });
    }

    if (booking.status === "confirmed") {
      return res.status(400).json({
        success: false,
        message: "This booking is already paid.",
      });
    }

    // Demo order ID
    const orderId =
      `ORDER_${Date.now()}_${Math.random()
        .toString(36)
        .slice(2, 8)
        .toUpperCase()}`;

    const payment = await Payment.create({
      booking: booking._id,
      user: req.user._id,
      orderId,
      amount: booking.totalAmount,
      currency: "INR",
      status: "created",
    });

    return res.status(201).json({
      success: true,
      message: "Payment order created.",
      orderId: payment.orderId,
      amount: payment.amount,
      currency: payment.currency,
    });
  } catch (err) {
    console.error("Create payment order error:", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Could not create payment order.",
    });
  }
};

// =====================================================
// VERIFY PAYMENT
// POST /api/payment/verify
// =====================================================

export const verifyPayment = async (req, res) => {
  try {
    const {
      orderId,
      paymentId,
      bookingId,
    } = req.body;

    if (!req.user?._id) {
      return res.status(401).json({
        success: false,
        message: "Please login.",
      });
    }

    if (!orderId || !bookingId) {
      return res.status(400).json({
        success: false,
        message: "Order ID and booking ID are required.",
      });
    }

    const payment = await Payment.findOne({
      orderId,
      booking: bookingId,
      user: req.user._id,
    });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment order not found.",
      });
    }

    const booking = await Booking.findById(
      bookingId
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    // Demo payment verification
    payment.paymentId =
      paymentId ||
      `PAY_${Date.now()}`;

    payment.status = "paid";

    await payment.save();

    booking.status = "confirmed";

    await booking.save();

    return res.json({
      success: true,
      message: "Payment verified successfully.",
      payment,
      booking,
    });
  } catch (err) {
    console.error("Verify payment error:", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Payment verification failed.",
    });
  }
};