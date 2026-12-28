
require("dotenv").config();

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const analysisRoutes = require("./routes/analysisRoutes");

const app = express();
const allowedOrigins = [
  "http://localhost:5173",
  "https://matchlens-amber.vercel.app",
];

// 1. CORS configuration
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);


// 2. Body parsing middleware — MUST come before routes
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// 3. API routes
app.use("/api/auth", authRoutes);
app.use("/api/analysis", analysisRoutes);

// 4. Welcome route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to MatchLens API!",
  });
});

// 5. Start server after MongoDB connects
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`MatchLens server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
