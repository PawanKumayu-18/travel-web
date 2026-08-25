import express from "express";
import { getProfile, updateProfile, changePassword } from "../controllers/profileController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/",               protect, getProfile);
router.post("/update",        protect, updateProfile);
router.post("/change-password", protect, changePassword);

export default router;