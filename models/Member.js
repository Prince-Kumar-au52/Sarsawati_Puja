import mongoose from "mongoose";

const memberSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  position: {
    type: String,
    
  },
  photo: {
    type: String,
    required: true
  }
}, { timestamps: true });

export default mongoose.model("Member", memberSchema);
