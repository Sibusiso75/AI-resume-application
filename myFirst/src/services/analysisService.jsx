
const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

// Get all analyses belonging to the logged-in user
export const getAnalysisHistory = async (token) => {
  const response = await fetch(`${API_URL}/api/analysis`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Unable to load analysis history.");
  }

  return data.analyses;
};

// Get one analysis by ID
export const getAnalysisById = async (id, token) => {
  const response = await fetch(`${API_URL}/api/analysis/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Unable to load this analysis.");
  }

  return data.analysis;
};

// Delete an analysis
export const deleteAnalysis = async (id, token) => {
  const response = await fetch(`${API_URL}/api/analysis/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Unable to delete this analysis.");
  }

  return data;
};
