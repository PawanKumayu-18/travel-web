import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import compression from "compression";
import cors from "cors";

import connectDB from "./config/db.js";
import { optionalAuth } from "./middleware/authMiddleware.js";

import destinationsRouter from "./routes/destinations.js";
import packagesRouter from "./routes/packages.js";
import authRouter from "./routes/auth.js";
import bookingRouter from "./routes/booking.js";
import adminRouter from "./routes/admin.js";
import miscRouter from "./routes/misc.js";
import profileRouter from "./routes/profile.js";
import paymentRoutes from "./routes/payment.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ================= MIDDLEWARE =================

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ================= CORS =================

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://travel-web-vert-nu.vercel.app",
    ],
    credentials: true,
  })
);

app.use(cookieParser());
app.use(compression());

// ================= DATABASE =================

connectDB();

// ================= AUTH MIDDLEWARE =================

app.use(optionalAuth);

// ================= API ROUTES =================

// DESTINATIONS
app.use("/api/destinations", destinationsRouter);

// PACKAGES
app.use("/api/packages", packagesRouter);

// AUTH
app.use("/api/auth", authRouter);

// BOOKING
app.use("/api/booking", bookingRouter);

// ADMIN
app.use("/api/admin", adminRouter);

// PROFILE
app.use("/api/profile", profileRouter);

// CONTACT / REVIEWS / OTHER
app.use("/api", miscRouter);

// payment 
app.use("/api/payment", paymentRoutes);

// ================= 404 =================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

// ================= ERROR HANDLER =================

app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// ================= SERVER =================

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});