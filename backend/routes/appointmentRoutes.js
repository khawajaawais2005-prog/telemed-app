import express from "express";
import multer from "multer";
import Appointment from "../models/Appointment.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// GET /api/appointments?doctorId=&patientId=&status=
router.get("/", async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.doctorId) filter.doctor = req.query.doctorId;
    if (req.query.patientId) filter.patient = req.query.patientId;
    if (req.query.status) filter.status = req.query.status;
    const appointments = await Appointment.find(filter)
      .populate("doctor")
      .populate("patient")
      .sort({ createdAt: -1 });
    res.json(appointments);
  } catch (err) {
    next(err);
  }
});

// POST /api/appointments - book a new appointment
router.post("/", async (req, res, next) => {
  try {
    const appointment = await Appointment.create(req.body);
    res.status(201).json(appointment);
  } catch (err) {
    next(err);
  }
});

// PATCH /api/appointments/:id - update status, symptoms, etc.
router.patch("/:id", async (req, res, next) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!appointment) return res.status(404).json({ message: "Appointment not found" });
    res.json(appointment);
  } catch (err) {
    next(err);
  }
});

// PATCH /api/appointments/:id/cancel
router.patch("/:id/cancel", async (req, res, next) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: "cancelled" },
      { new: true }
    );
    res.json(appointment);
  } catch (err) {
    next(err);
  }
});

// POST /api/appointments/:id/reports - upload medical reports / prescriptions
router.post("/:id/reports", upload.array("files"), async (req, res, next) => {
  try {
    const fileNames = req.files.map((f) => f.filename);
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { $push: { reports: { $each: fileNames } } },
      { new: true }
    );
    res.json(appointment);
  } catch (err) {
    next(err);
  }
});

export default router;
