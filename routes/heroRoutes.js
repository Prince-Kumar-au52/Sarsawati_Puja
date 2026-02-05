import express from "express";
import Hero from "../models/Hero.js";
import upload from "../middleware/upload.js";
import auth from "../middleware/authMiddleware.js";
import fs from "fs";

const router = express.Router();

/* ➕ Add slide */
router.post("/", auth, upload.single("image"), async (req, res) => {
  const slide = await Hero.create({
    title: req.body.title,
    subtitle: req.body.subtitle,
    image: req.file.filename
  });
  res.json(slide);
});

/* 📥 Get all slides */
router.get("/", async (req, res) => {
  const slides = await Hero.find().sort({ createdAt: -1 });
  res.json(slides);
});

/* ✏ Update slide */
router.put("/:id", auth, upload.single("image"), async (req, res) => {
  const old = await Hero.findById(req.params.id);

  if (old?.image) fs.unlinkSync(`uploads/${old.image}`);

  const updated = await Hero.findByIdAndUpdate(
    req.params.id,
    {
      title: req.body.title,
      subtitle: req.body.subtitle,
      image: req.file.filename
    },
    { new: true }
  );

  res.json(updated);
});

/* 🗑 Delete slide */
router.delete("/:id", auth, async (req, res) => {
  const slide = await Hero.findById(req.params.id);
  if (slide?.image) fs.unlinkSync(`uploads/${slide.image}`);
  await slide.deleteOne();
  res.json({ success: true });
});

export default router;
