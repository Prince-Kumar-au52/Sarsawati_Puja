import express from "express";
import Contact from "../models/Contact.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

/* 📩 Submit message (public) */
router.post("/", async (req, res) => {
  const msg = await Contact.create(req.body);
  res.json(msg);
});

/* 📥 Get all messages (admin) */
router.get("/", auth, async (req, res) => {
  const msgs = await Contact.find().sort({ createdAt: -1 });
  res.json(msgs);
});

/* 🗑 Delete message */
router.delete("/:id", auth, async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

export default router;
