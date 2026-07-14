import express from "express";
import MedicalRecord from "../models/MedicalRecord.js";
import Appointment from "../models/Appointment.js";

const router = express.Router();

// GET /api/history/:patientId - full consultation history for a patient
router.get("/:patientId", async (req, res, next) => {
  try {
    const records = await MedicalRecord.find({ patient: req.params.patientId })
      .populate("doctor")
      .populate("appointment")
      .sort({ createdAt: -1 });
    res.json(records);
  } catch (err) {
    next(err);
  }
});

// POST /api/history - save a completed consultation to the patient's history
router.post("/", async (req, res, next) => {
  try {
    const record = await MedicalRecord.create(req.body);
    await Appointment.findByIdAndUpdate(req.body.appointment, { status: "completed" });
    res.status(201).json(record);
  } catch (err) {
    next(err);
  }
});

export default router;
