
const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

export const analyzeResume = async (
  resume,
  jobDescription,
  token = null
) => {
  if (!resume?.trim() || !jobDescription?.trim()) {
    throw new Error(
      "Please provide both your resume and job description."
    );
  }

  try {
    const headers = {
      "Content-Type": "application/json",
    };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}/api/analysis`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        resumeText: resume.trim(),
        jobDescription: jobDescription.trim(),
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Unable to analyze your resume."
      );
    }

    const analysis = data.analysis;

    if (!analysis) {
      throw new Error("Invalid analysis response from server.");
    }

    const score = analysis.matchScore;
    const matchedSkills = analysis.matchedSkills || [];
    const missingKeywords = analysis.missingKeywords || [];
    const suggestions = analysis.suggestions || [];

    return {
      score,
      matchedSkills,
      missingKeywords,
      suggestions,
      totalKeywords:
        matchedSkills.length + missingKeywords.length,
      matchedCount: matchedSkills.length,
      summary: getSummary(score),
      id: analysis.id,
      createdAt: analysis.createdAt,
    };

  } catch (error) {
    console.error("Resume Analysis Error:", error);
    throw new Error(
      error.message || "Something went wrong. Please try again."
    );
  }
};

function getSummary(score) {
  if (score >= 85) {
    return "Excellent match! Your resume aligns strongly with this role.";
  }

  if (score >= 65) {
    return "Good match! A few improvements could strengthen your application.";
  }

  if (score >= 40) {
    return "Moderate match. Consider addressing the missing skills.";
  }

  return "Your resume needs significant tailoring for this position.";
}
