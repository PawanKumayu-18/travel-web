import User    from "../models/User.js";
import Booking from "../models/Booking.js";
import Review  from "../models/Review.js";
import bcrypt  from "bcryptjs";

// ===== GET PROFILE =====
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    const bookings = await Booking.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    const reviews = await Review.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.render("profile", {
      title: "My Profile",
      user,
      bookings,
      reviews,
    });
  } catch (err) {
    res.render("error", { title: "Error", message: err.message });
  }
};

// ===== UPDATE PROFILE =====
export const updateProfile = async (req, res) => {
  try {
    const { name, phone } = req.body;

    await User.findByIdAndUpdate(req.user._id, { name, phone });

    res.redirect("/profile");
  } catch (err) {
    res.render("error", { title: "Error", message: err.message });
  }
};

// ===== CHANGE PASSWORD =====
export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user._id).select("+password");

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.redirect("/profile");
    }

    user.password = await bcrypt.hash(newPassword, 12);
    await user.save();

    res.redirect("/profile");
  } catch (err) {
    res.render("error", { title: "Error", message: err.message });
  }
};