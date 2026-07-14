import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    status: {
      type: String,
      enum: ["booked", "waiting", "ready", "in-call", "completed", "cancelled"],
      default: "booked",
    },
    queuePosition: { type: Number, default: 0 },
    symptoms: [{ type: String }],
    description: { type: String },
    allergies: { type: String },
    medications: { type: String },
    reports: [{ type: String }],
    prescriptionUploads: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model("Appointment", appointmentSchema);
