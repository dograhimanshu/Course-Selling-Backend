
import express from "express";
import Purchase from "../models/Purchase.js";
import { authMiddleware, roleMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.post("/:courseId", authMiddleware, roleMiddleware(["student"]), async (req, res) => {
  const purchase = await Purchase.create({ studentId: req.user.id, courseId: req.params.courseId });
  res.json({ msg: "Purchase successful (mock)", purchase });
});

router.get("/my", authMiddleware, roleMiddleware(["student"]), async (req, res) => {
  const purchases = await Purchase.find({ studentId: req.user.id }).populate("courseId");
  res.json(purchases);
});

export default router;
