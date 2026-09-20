import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/apiService";

import DashboardLayout from "../../components/layout/DashboardLayout";
import { addNotification } from "../../utils/notifications";
import UploadHeader from "../../components/upload/UploadHeader";
import UploadArea from "../../components/upload/UploadArea";
import ImagePreview from "../../components/upload/ImagePreview";
import AnalyzeButton from "../../components/upload/AnalyzeButton";

function Upload() {
  const navigate = useNavigate();

  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleAnalyze() {
    if (!selectedImage) {
      alert("Please select an X-ray image.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first.");
      navigate("/login");
      return;
    }

    const userEmail = localStorage.getItem("userEmail");
    const formData = new FormData();
    formData.append("image", selectedImage.file);

    try {
      setLoading(true);

      const response = await api.post("/predict/", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      const prediction = response.data.prediction;

      addNotification("Scan Completed Successfully", userEmail);
      if (prediction?.toUpperCase() === "PNEUMONIA") {
        addNotification("Pneumonia Detected", userEmail);
      } else {
        addNotification("Normal Result", userEmail);
      }
      addNotification("Prediction Saved", userEmail);

      navigate("/result", { state: response.data });
    } catch (error) {
      console.error(error.response?.data || error);
      alert("Prediction failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <DashboardLayout>
      <UploadHeader />

      <div className="max-w-3xl mx-auto space-y-8 mt-6">
        <UploadArea
          selectedImage={selectedImage}
          setSelectedImage={setSelectedImage}
        />

        {selectedImage && (
          <div className="flex justify-center transition-all duration-500 ease-in-out">
            <div className="w-full max-w-lg">
              <ImagePreview selectedImage={selectedImage} />
            </div>
          </div>
        )}

        <div className="flex justify-center pt-4">
          <div className="w-full max-w-lg">
            <AnalyzeButton onAnalyze={handleAnalyze} loading={loading} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Upload;