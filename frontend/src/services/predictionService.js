import axios from "axios";

const API_URL = "https://medivision-ai-0gyd.onrender.com";

export async function analyzeXray(file) {
  const formData = new FormData();
  formData.append("image", file);

  const token = localStorage.getItem("token");

  const response = await axios.post(
    `${API_URL}/predict/`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
}

export async function getPredictions() {
  const token = localStorage.getItem("token");

  const response = await axios.get(
    `${API_URL}/predict/`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
}