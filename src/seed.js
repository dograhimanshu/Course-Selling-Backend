
import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import Course from "./models/Course.js";

dotenv.config();

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected for seeding");

    await User.deleteMany({});
    await Course.deleteMany({});

    const hashed = await bcrypt.hash("password123", 10);

    const admin = await User.create({ username: "admin", email: "admin@example.com", password: hashed, role: "admin" });
    const instructor = await User.create({ username: "instructor", email: "instructor@example.com", password: hashed, role: "instructor" });
    const student = await User.create({ username: "student", email: "student@example.com", password: hashed, role: "student" });

    const course1 = await Course.create({ title: "Intro to Node.js", description: "Basics of Node", price: 20, instructorId: instructor._id, approved: true });
    const course2 = await Course.create({ title: "Advanced Express", description: "Middleware & APIs", price: 30, instructorId: instructor._id, approved: false });

    console.log("Seed complete:", { admin, instructor, student, course1, course2 });
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
