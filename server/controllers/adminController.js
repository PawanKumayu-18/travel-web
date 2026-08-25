import User from "../models/User.js";
import Booking from "../models/Booking.js";
import Destination from "../models/Destination.js";
import Package from "../models/Package.js";
import Review from "../models/Review.js";
import Contact from "../models/Contact.js";

// ===== DASHBOARD =====
export const getDashboard = async (req, res) => {
  try {
    const [
      totalBookings,
      totalUsers,
      totalDestinations,
      totalPackages,
      pendingReviews,
      unreadContacts,
      recentBookings,
    ] = await Promise.all([
      Booking.countDocuments(),
      User.countDocuments(),
      Destination.countDocuments(),
      Package.countDocuments(),
      Review.countDocuments({ status: "pending" }),
      Contact.countDocuments({ status: "unread" }),
      Booking.find().sort({ createdAt: -1 }).limit(5).populate("user", "name email"),
    ]);

    const revenue = await Booking.aggregate([
      { $match: { status: "confirmed" } },
      { $group: { _id: null, total: { $sum: "$totalAmount" } } },
    ]);

    res.render("admin/dashboard", {
      title: "Admin Dashboard",
      stats: {
        totalBookings,
        totalUsers,
        totalDestinations,
        totalPackages,
        pendingReviews,
        unreadContacts,
        revenue: revenue[0]?.total || 0,
      },
      recentBookings,
    });

  } catch (err) {
    console.error("Admin error:", err);
    res.render("error", { title: "Error", message: err.message });
  }
};

// ===== USERS =====
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json({ success: true, users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.redirect("/admin");
  } catch (err) {
    res.render("error", { title: "Error", message: err.message });
  }
};