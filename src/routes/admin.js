
import express from "express";
import User from "../models/User.js";
import Course from "../models/Course.js";
import Purchase from "../models/Purchase.js";
import { authMiddleware, roleMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.put("/courses/:id/approve", authMiddleware, roleMiddleware(["admin"]), async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id, { approved: true }, { new: true });
  res.json(course);
});

router.get("/stats", authMiddleware, roleMiddleware(["admin"]), async (req, res) => {
  const users = await User.countDocuments();
  const courses = await Course.countDocuments();
  const purchases = await Purchase.countDocuments();
  res.json({ users, courses, purchases });
});

export default router;
