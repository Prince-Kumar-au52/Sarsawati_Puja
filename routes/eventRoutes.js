import express from "express";
import Event from "../models/Event.js";
import authMiddleware from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// Add event with image
router.post(
  "/",
  authMiddleware,
  upload.single("image"),
  async (req, res) => {
    try {
      const event = await Event.create({
        title: req.body.title,
        date: req.body.date,
        description: req.body.description,
        image: req.file.filename   // saved image name
      });

      res.json(event);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
);

// Get all events
router.get("/", async (req, res) => {
  const events = await Event.find();
  res.json(events);
});

// Delete event + image
router.delete("/:id", async (req, res) => {
  const event = await Event.findById(req.params.id);

  if (!event) return res.status(404).json({ message: "Not found" });

  await Event.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

export default router;
