
import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  category: String,
  instructorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  approved: { type: Boolean, default: false },
  lessons: [{ title: String, content: String }],
  ratings: [{ studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, rating: Number, review: String }]
}, { timestamps: true });

export default mongoose.model("Course", courseSchema);
