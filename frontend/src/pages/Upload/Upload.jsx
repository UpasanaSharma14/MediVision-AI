import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/apiService";

import DashboardLayout from "../../components/layout/DashboardLayout";
import { addNotification } from "../../utils/notifications";
import UploadHeader from "../../components/upload/UploadHeader";
import UploadArea from "../../components/upload/UploadArea";
import ImagePreview from "../../components/upload/ImagePreview";
import PatientForm from "../../components/upload/PatientForm";
import AnalyzeButton from "../../components/upload/AnalyzeButton";

function Upload() {
  const navigate = useNavigate();

  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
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

    // Get the logged-in user's email
    const userEmail = localStorage.getItem("userEmail");

    const formData = new FormData();
    formData.append("image", selectedImage.file);

    try {
      setLoading(true);

      const response = await api.post(
        "/predict/",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      // Get AI prediction
      const prediction = response.data.prediction;

      // Scan completed notification
      addNotification(
        "Scan Completed Successfully",
        userEmail
      );

      // Prediction-specific notification
      if (prediction?.toUpperCase() === "PNEUMONIA") {
        addNotification(
          "Pneumonia Detected",
          userEmail
        );
      } else {
        addNotification(
          "Normal Result",
          userEmail
        );
      }

      // Prediction saved notification
      addNotification(
        "Prediction Saved",
        userEmail
      );

      console.log("Notifications Added");

      console.log(
        `Notifications for ${userEmail}:`,
        JSON.parse(
          localStorage.getItem(
            `notifications_${userEmail}`
          )
        )
      );

      console.log("Prediction:", prediction);
      console.log("Response:", response.data);

      // Navigate to result page
      navigate("/result", {
        state: response.data,
      });

    } catch (error) {
      console.error(
        error.response?.data || error
      );

      alert("Prediction failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <UploadHeader />

      <div className="space-y-8">
        <UploadArea
          selectedImage={selectedImage}
          setSelectedImage={setSelectedImage}
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <ImagePreview
            selectedImage={selectedImage}
          />

          <PatientForm />
        </div>

        <AnalyzeButton
          onAnalyze={handleAnalyze}
          loading={loading}
        />
      </div>
    </DashboardLayout>
  );
}

export default Upload;