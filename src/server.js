
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import morgan from "morgan";
import authRoutes from "./routes/auth.js";
import courseRoutes from "./routes/courses.js";
import purchaseRoutes from "./routes/purchases.js";
import adminRoutes from "./routes/admin.js";

dotenv.config();
const app = express();
app.use(express.json());
app.use(morgan("dev"));

app.use("/auth", authRoutes);
app.use("/courses", courseRoutes);
app.use("/purchase", purchaseRoutes);
app.use("/admin", adminRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT, () => console.log(`✅ Server running on port ${process.env.PORT}`));
  })
  .catch(err => console.error(err));
