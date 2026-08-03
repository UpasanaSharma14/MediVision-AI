import { useLocation, useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";

function Result() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return (
      <DashboardLayout>
        <div className="text-center mt-10">
          <h2 className="text-2xl font-bold">No Result Found</h2>

          <button
            onClick={() => navigate("/upload")}
            className="mt-6 bg-cyan-600 text-white px-6 py-3 rounded-lg"
          >
            Go Back
          </button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto bg-white shadow rounded-xl p-8 mt-8">

        <h1 className="text-3xl font-bold mb-6">
          Prediction Result
        </h1>

        <p className="mb-4">
          <strong>Filename:</strong> {state.filename}
        </p>

        <p className="mb-4">
          <strong>Prediction:</strong> {state.prediction}
        </p>

        <p className="mb-4">
          <strong>Confidence:</strong>{" "}
          {Number(state.confidence).toFixed(2)}%
        </p>

        <button
          onClick={() => navigate("/upload")}
          className="mt-6 bg-cyan-600 text-white px-6 py-3 rounded-lg"
        >
          Analyze Another Image
        </button>

      </div>
    </DashboardLayout>
  );
}

export default Result;