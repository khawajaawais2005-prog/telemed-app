import express from "express";
import Appointment from "../models/Appointment.js";

const router = express.Router();

// GET /api/queue/:doctorId - current queue for a doctor, ordered by position
router.get("/:doctorId", async (req, res, next) => {
  try {
    const queue = await Appointment.find({
      doctor: req.params.doctorId,
      status: { $in: ["waiting", "ready"] },
    })
      .populate("patient")
      .sort({ queuePosition: 1 });
    res.json(queue);
  } catch (err) {
    next(err);
  }
});

// PATCH /api/queue/:doctorId/advance - move to next patient, shift positions down
router.patch("/:doctorId/advance", async (req, res, next) => {
  try {
    const current = await Appointment.findOneAndUpdate(
      { doctor: req.params.doctorId, status: "in-call" },
      { status: "completed" },
      { new: true }
    );

    const waiting = await Appointment.find({
      doctor: req.params.doctorId,
      status: { $in: ["waiting", "ready"] },
    }).sort({ queuePosition: 1 });

    await Promise.all(
      waiting.map((appt, index) =>
        Appointment.findByIdAndUpdate(appt._id, {
          queuePosition: index + 1,
          status: index === 0 ? "ready" : "waiting",
        })
      )
    );

    res.json({ completed: current, queue: waiting });
  } catch (err) {
    next(err);
  }
});

export default router;
