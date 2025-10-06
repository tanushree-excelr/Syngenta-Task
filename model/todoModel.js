import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: false }, // optional
  title: { type: String, required: true },
  description: { type: String, default: "" },
  completed: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Todo", todoSchema);
