
const express = require("express");

const {
  createAnalysis,
  getAnalysisHistory,
  getAnalysisById,
  deleteAnalysis,
} = require("../controllers/analysisController");

const {
  protect,
  optionalAuth,
} = require("../middleware/authMiddleware");

const router = express.Router();

// Guest and registered users can analyse resumes
router.post("/", optionalAuth, createAnalysis);

// Registered users only
router.get("/", protect, getAnalysisHistory);
router.get("/:id", protect, getAnalysisById);
router.delete("/:id", protect, deleteAnalysis);

module.exports = router;
