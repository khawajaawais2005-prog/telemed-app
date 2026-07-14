import mongoose from "mongoose";

const queueSchema = new mongoose.Schema(
  {
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    date: { type: String, required: true },
    entries: [
      {
        appointment: { type: mongoose.Schema.Types.ObjectId, ref: "Appointment" },
        position: { type: Number },
        status: {
          type: String,
          enum: ["waiting", "current", "completed"],
          default: "waiting",
        },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Queue", queueSchema);
