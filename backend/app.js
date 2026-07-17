const express = require("express");
const authRoutes = require("./features/auth/auth.routes");
const interviewRoutes = require("./features/interview/interview.routes");
const resumeRoutes = require("./features/resume/resume.routes");
const questionRoutes = require("./features/question/question.routes");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./docs/swagger");
const errorHandler = require("./middleware/errorHandler");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/interviews", interviewRoutes);
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

app.use("/api/v1/resume", resumeRoutes);
app.use("/api/v1/questions", questionRoutes);

// Test Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "🚀 InterviewPilot AI Backend is running!",
  });
});

app.use(errorHandler);

module.exports = app;