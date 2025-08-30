
import express from "express";
import Course from "../models/Course.js";
import { authMiddleware, roleMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.post("/", authMiddleware, roleMiddleware(["instructor"]), async (req, res) => {
  const course = await Course.create({ ...req.body, instructorId: req.user.id });
  res.json(course);
});

router.get("/", async (req, res) => {
  const courses = await Course.find({ approved: true });
  res.json(courses);
});

router.post("/:id/review", authMiddleware, roleMiddleware(["student"]), async (req, res) => {
  const { rating, review } = req.body;
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ msg: "Course not found" });
  course.ratings.push({ studentId: req.user.id, rating, review });
  await course.save();
  res.json(course);
});

export default router;
