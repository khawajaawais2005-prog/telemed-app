import express from "express";
import Notification from "../models/Notification.js";

const router = express.Router();

// GET /api/notifications/:recipientId
router.get("/:recipientId", async (req, res, next) => {
  try {
    const notifications = await Notification.find({ recipient: req.params.recipientId }).sort({
      createdAt: -1,
    });
    res.json(notifications);
  } catch (err) {
    next(err);
  }
});

// POST /api/notifications
router.post("/", async (req, res, next) => {
  try {
    const notification = await Notification.create(req.body);
    res.status(201).json(notification);
  } catch (err) {
    next(err);
  }
});

// PATCH /api/notifications/:id/read
router.patch("/:id/read", async (req, res, next) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    );
    res.json(notification);
  } catch (err) {
    next(err);
  }
});

export default router;
