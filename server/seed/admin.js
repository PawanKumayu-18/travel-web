import dotenv from "dotenv";
import connectDB from "../config/db.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";

dotenv.config();
connectDB();

const createAdmin = async () => {
  try {
    const existing = await User.findOne({ email: "admin@travelgo.in" });
    if (existing) {
      console.log("✅ Admin already exists!");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash("admin123", 12);

    await User.create({
      name:     "TravelGo Admin",
      email:    "admin@travelgo.in",
      phone:    "6265651487",
      password: hashedPassword,
      role:     "admin",
    });

    console.log("✅ Admin created!");
    console.log("📧 Email:    admin@travelgo.in");
    console.log("🔑 Password: admin123");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error:", err);
    process.exit(1);
  }
};

createAdmin();