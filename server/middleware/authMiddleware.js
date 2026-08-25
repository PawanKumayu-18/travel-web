import jwt from "jsonwebtoken";
import User from "../models/User.js";

// ===== PROTECT =====
export const protect = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.redirect("/login");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.redirect("/login");
    }

    next();
  } catch (err) {
    res.clearCookie("token");
    res.redirect("/login");
  }
};

// ===== ADMIN ONLY =====
export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    return next();
  }
  res.status(403).render("error", {
    title: "Access Denied",
    message: "Yeh page sirf admin ke liye hai!",
  });
};

// ===== OPTIONAL AUTH =====
export const optionalAuth = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select("-password");
    }
  } catch (err) {
    req.user = null;
  }
  next();
};