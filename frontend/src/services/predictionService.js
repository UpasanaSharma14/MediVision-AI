import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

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