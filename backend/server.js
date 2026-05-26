require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const connectDB = require("./config/database");
const errorHandler = require("./middleware/errorHandler");

// Import Routes
const authRoutes = require("./routes/auth");
const eventRoutes = require("./routes/events");
const leaderboardRoutes = require("./routes/leaderboard");
const teamRoutes = require("./routes/teams");
const bookingRoutes = require("./routes/bookings");
const moodRoutes = require("./routes/mood");
const feedRoutes = require("./routes/feed");
const certificateRoutes = require("./routes/certificates");
const studentRoutes = require("./routes/students");
const adminRoutes = require("./routes/admin");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
  }),
);
app.use(morgan("combined"));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1000, // Increased for development - allows more API requests
  message: "Too many requests from this IP, please try again later.",
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/leaderboard", leaderboardRoutes);
app.use("/api/teams", teamRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/mood", moodRoutes);
app.use("/api/feed", feedRoutes);
app.use("/api/certificates", certificateRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/admin", adminRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Error Handler
app.use(errorHandler);

// Start Server
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();

module.exports = app;
