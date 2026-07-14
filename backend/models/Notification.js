import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    recipientType: { type: String, enum: ["patient", "doctor"], required: true },
    recipient: { type: mongoose.Schema.Types.ObjectId, required: true },
    title: { type: String, required: true },
    body: { type: String },
    type: {
      type: String,
      enum: [
        "appointment_booked",
        "appointment_reminder",
        "doctor_ready",
        "consultation_started",
        "consultation_ended",
        "prescription_available",
      ],
      default: "appointment_booked",
    },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Notification", notificationSchema);
