require("dotenv").config();

const cors = require("cors");
const express = require("express");
const connectDB = require("./config/db");
const { errorHandler, notFound } = require("./middleware/errors");
const adminRoutes = require("./routes/adminRoutes");
const authRoutes = require("./routes/authRoutes");
const courseRoutes = require("./routes/courseRoutes");
const enrollmentRoutes = require("./routes/enrollmentRoutes");

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (req, res) => res.json({ status: "ok", service: "LearnHub API" }));
app.get("/health", (req, res) => res.json({ status: "ok", service: "LearnHub API" }));
app.use("/", authRoutes);
app.use("/", courseRoutes);
app.use("/", enrollmentRoutes);
app.use("/admin", adminRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api", enrollmentRoutes);
app.use("/api/admin", adminRoutes);
app.use(notFound);
app.use(errorHandler);

const port = process.env.PORT || 5000;
if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is required");
}

connectDB()
  .then(() => {
    app.listen(port, () => console.log(`LearnHub API listening on port ${port}`));
  })
  .catch((error) => {
    console.error("Unable to start LearnHub API:", error.message);
    process.exit(1);
  });
