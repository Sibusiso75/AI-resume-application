
const Analysis = require("../models/Analysis");
const analyzeResume = require("../services/aiService");

// Analyze resume
const createAnalysis = async (req, res) => {
  try {
    const { resumeText, jobDescription } = req.body || {};

    // Validate input
    if (
      typeof resumeText !== "string" ||
      typeof jobDescription !== "string" ||
      !resumeText.trim() ||
      !jobDescription.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide both resume text and job description.",
      });
    }

    // Prevent excessively large requests
    if (resumeText.length > 30000 || jobDescription.length > 20000) {
      return res.status(413).json({
        success: false,
        message: "Resume or job description is too long.",
      });
    }

    // Call Gemini AI service
    const result = await analyzeResume(
      resumeText.trim(),
      jobDescription.trim()
    );

    // Save analysis to MongoDB
    const analysis = await Analysis.create({
      user: req.user?._id || null,
      resumeText: resumeText.trim(),
      jobDescription: jobDescription.trim(),
      matchScore: result.matchScore,
      matchedSkills: result.matchedSkills,
      missingKeywords: result.missingKeywords,
      suggestions: result.suggestions,
    });

    return res.status(201).json({
      success: true,
      message: "Resume analyzed successfully.",
      analysis: {
        id: analysis._id,
        ...result,
        createdAt: analysis.createdAt,
      },
    });

  } catch (error) {
    console.error("Analysis Controller Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to analyze resume. Please try again.",
    });
  }
};


const getAnalysisHistory = async (req, res) => {
  try {
    const analyses = await Analysis.find({
      user: req.user._id,
    })
      .select("-resumeText -jobDescription")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: analyses.length,
      analyses,
    });
  } catch (error) {
    console.error("Get History Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve analysis history.",
    });
  }
};

const getAnalysisById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!require("mongoose").isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid analysis ID.",
      });
    }

    const analysis = await Analysis.findOne({
      _id: id,
      user: req.user._id,
    });

    if (!analysis) {
      return res.status(404).json({
        success: false,
        message: "Analysis not found.",
      });
    }

    return res.status(200).json({
      success: true,
      analysis,
    });
  } catch (error) {
    console.error("Get Analysis Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve analysis.",
    });
  }
};

const deleteAnalysis = async (req, res) => {
  try {
    const { id } = req.params;

    if (!require("mongoose").isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid analysis ID.",
      });
    }

    const analysis = await Analysis.findOneAndDelete({
      _id: id,
      user: req.user._id,
    });

    if (!analysis) {
      return res.status(404).json({
        success: false,
        message: "Analysis not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Analysis deleted successfully.",
    });
  } catch (error) {
    console.error("Delete Analysis Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to delete analysis.",
    });
  }
};

module.exports = {
  createAnalysis,
  getAnalysisHistory,
  getAnalysisById,
  deleteAnalysis,
};



