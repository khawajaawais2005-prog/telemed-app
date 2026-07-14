import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Doctor from "../models/Doctor.js";

const router = express.Router();

// GET /api/doctors - list all doctors (for the booking page)
router.get("/", async (req, res, next) => {
  try {
    const doctors = await Doctor.find().select("-passwordHash");
    res.json(doctors);
  } catch (err) {
    next(err);
  }
});

// POST /api/doctors/login
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const doctor = await Doctor.findOne({ email });
    if (!doctor) return res.status(401).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, doctor.passwordHash);
    if (!match) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: doctor._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    res.json({ token, doctor: { id: doctor._id, name: doctor.name } });
  } catch (err) {
    next(err);
  }
});

export default router;
