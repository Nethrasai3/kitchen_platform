import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true, sparse: true }, // Sparse index for optional email
    phone: { type: String, unique: true, sparse: true }, // Keep phone for compatibility
    passwordHash: String,
    role: {
      type: String,
      enum: ["ADMIN", "CASHIER", "CHEF", "DELIVERY"],
      default: "ADMIN",
    },
    verificationCode: String, // Temporary code
    verificationExpires: Date, // Code expiry
    isVerified: { type: Boolean, default: false }, // Email verified flag
  },
  { timestamps: true }
);

export default mongoose.model("User", UserSchema);
