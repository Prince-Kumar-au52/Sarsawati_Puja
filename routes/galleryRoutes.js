import express from "express";
import fs from "fs";
import path from "path";
import Gallery from "../models/Gallery.js";
import upload from "../middleware/upload.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

/* 📤 Upload image (admin only) */
router.post("/", auth, upload.single("image"), async (req, res) => {
  const image = await Gallery.create({
    image: req.file.filename
  });
  res.json(image);
});

/* 📥 Get all images */
router.get("/", async (req, res) => {
  const images = await Gallery.find().sort({ createdAt: -1 });
  res.json(images);
});

/* ✏ Update image (replace old file) */
router.put("/:id", auth, upload.single("image"), async (req, res) => {
  const oldImage = await Gallery.findById(req.params.id);

  if (oldImage) {
    const filePath = path.join("uploads", oldImage.image);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  }

  const updated = await Gallery.findByIdAndUpdate(
    req.params.id,
    { image: req.file.filename },
    { new: true }
  );

  res.json(updated);
});

/* 🗑 Delete image */
router.delete("/:id", auth, async (req, res) => {
  const image = await Gallery.findById(req.params.id);

  if (image) {
    const filePath = path.join("uploads", image.image);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    await image.deleteOne();
  }

  res.json({ success: true });
});

export default router;
