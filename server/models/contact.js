import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    // =====================================================
    // USER INFORMATION
    // =====================================================

    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 50,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 100,
    },

    phone: {
      type: String,
      trim: true,
      default: "",
      maxlength: 20,
    },

    // =====================================================
    // MESSAGE INFORMATION
    // =====================================================

    subject: {
      type: String,
      trim: true,
      default: "",
      maxlength: 100,
    },

    message: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 1000,
    },

    // =====================================================
    // ADMIN STATUS
    // =====================================================

    status: {
      type: String,
      enum: ["unread", "read", "replied"],
      default: "unread",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Contact", contactSchema);