import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, default: "user" }, // لو عايز role-based auth بعدين
}, { timestamps: true });

export default mongoose.model("User", userSchema);
