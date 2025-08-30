
import mongoose from "mongoose";

const purchaseSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
  purchaseDate: { type: Date, default: Date.now }
});

export default mongoose.model("Purchase", purchaseSchema);
