import express from "express";
import Prescription from "../models/Prescription.js";
import Notification from "../models/Notification.js";

const router = express.Router();

// GET /api/prescriptions/patient/:patientId
router.get("/patient/:patientId", async (req, res, next) => {
  try {
    const prescriptions = await Prescription.find({ patient: req.params.patientId })
      .populate("doctor")
      .sort({ createdAt: -1 });
    res.json(prescriptions);
  } catch (err) {
    next(err);
  }
});

// POST /api/prescriptions - doctor writes a new prescription
router.post("/", async (req, res, next) => {
  try {
    const prescription = await Prescription.create(req.body);
    await Notification.create({
      recipientType: "patient",
      recipient: req.body.patient,
      title: "Prescription available",
      body: "Your doctor has issued a new prescription.",
      type: "prescription_available",
    });
    res.status(201).json(prescription);
  } catch (err) {
    next(err);
  }
});

export default router;
