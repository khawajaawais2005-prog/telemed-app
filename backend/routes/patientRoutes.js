import express from "express";
import Patient from "../models/Patient.js";
import Appointment from "../models/Appointment.js";

const router = express.Router();

// POST /api/patients/register
router.post("/register", async (req, res, next) => {
  try {
    const patient = await Patient.create(req.body);
    res.status(201).json(patient);
  } catch (err) {
    next(err);
  }
});

// POST /api/patients/verify
// Body: { fullName, dob, gender, phone, email, appointmentId, cnic }
router.post("/verify", async (req, res, next) => {
  try {
    const { appointmentId, ...patientData } = req.body;

    let patient = await Patient.findOne({ email: patientData.email });
    if (!patient) {
      patient = await Patient.create({ ...patientData, verified: true });
    } else {
      patient.verified = true;
      await patient.save();
    }

    const appointment = appointmentId
      ? await Appointment.findById(appointmentId).populate("doctor")
      : null;

    res.json({ patient, appointment });
  } catch (err) {
    next(err);
  }
});

// GET /api/patients/:id
router.get("/:id", async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) return res.status(404).json({ message: "Patient not found" });
    res.json(patient);
  } catch (err) {
    next(err);
  }
});

export default router;
