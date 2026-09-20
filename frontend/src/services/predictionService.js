import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

const api = axios.create({
  baseURL: API_URL,
});

// Upload X-ray for prediction
export async function analyzeXray(file) {
  try {
    const formData = new FormData();
    formData.append("image", file);

    const token = localStorage.getItem("token");

    const response = await api.post("/predict/", formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    console.error("Prediction Error:", error);

    throw (
      error.response?.data || {
        detail: "Unable to analyze X-ray.",
      }
    );
  }
}

// Confirm and save prediction
export async function confirmAnalysis(data) {
  try {
    const token = localStorage.getItem("token");

    const response = await api.post("/predict/confirm", data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    console.error("Confirm Error:", error);
    throw error;
  }
}

// Get prediction history of logged-in user
export async function getPredictions() {
  try {
    const token = localStorage.getItem("token");

    const response = await api.get("/predict/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    console.error("History Error:", error);

    return [];
  }
}