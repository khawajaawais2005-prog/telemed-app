import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    specialization: { type: String, required: true },
    experience: { type: Number, default: 0 },
    rating: { type: Number, default: 0 },
    reviews: { type: Number, default: 0 },
    photo: { type: String },
    availableDays: [{ type: String }],
    slots: [{ type: String }],
    passwordHash: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Doctor", doctorSchema);
