import express from "express";
import Member from "../models/Member.js";
import authMiddleware from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// Add member
router.post(
  "/",
  authMiddleware,
  upload.single("photo"),
  async (req, res) => {
    try {
      const member = await Member.create({
        name: req.body.name,
        position: req.body.position,
        photo: req.file.filename
      });

      res.json(member);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
);

// Get all members
router.get("/", async (req, res) => {
  const members = await Member.find().sort({ createdAt: -1 });
  res.json(members);
});

// Delete member
router.delete("/:id", async (req, res) => {
  await Member.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

export default router;
