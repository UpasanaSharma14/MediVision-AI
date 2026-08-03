import { useState } from "react";
import { UploadCloud } from "lucide-react";
import { analyzeXray } from "../../services/predictionService";
import HealthQuote from "./HealthQuote";
function UploadCard({
  setResult,
  loading,
  setLoading,
}) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    try {
      setLoading(true);

      const response = await analyzeXray(selectedFile);

      setResult(response);
    } catch (error) {
      console.error(error);
      alert("Analysis failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-sm p-8 transition-colors duration-300">

      <div className="mb-6">

        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Upload Chest X-ray
        </h2>

        <p className="mt-2 text-slate-500 dark:text-slate-300">
          Upload a chest X-ray for AI-assisted pneumonia detection.
        </p>

      </div>

      <div
        className="
          border-2
          border-dashed
          border-slate-300
          dark:border-slate-600
          rounded-2xl
          p-16
          flex
          flex-col
          items-center
          justify-center
          hover:border-cyan-500
          hover:bg-cyan-50/40
          dark:hover:bg-slate-800
          transition-all
          duration-300
        "
      >

        <UploadCloud
          size={60}
          className="text-cyan-600 dark:text-cyan-400"
        />

        <h3 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">
          Drag & Drop your X-ray
        </h3>

        <p className="mt-2 text-slate-500 dark:text-slate-300">
          PNG, JPG or JPEG • Maximum 10 MB
        </p>

        <label
          htmlFor="fileUpload"
          className="
            mt-8
            rounded-xl
            bg-cyan-600
            px-6
            py-3
            text-white
            font-semibold
            hover:bg-cyan-700
            transition
            cursor-pointer
          "
        >
          Browse Files
        </label>

        <input
          id="fileUpload"
          type="file"
          accept="image/png,image/jpeg,image/jpg"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files[0];

            if (!file) return;

            setSelectedFile(file);
            setPreview(URL.createObjectURL(file));
          }}
        />

      </div>

      {preview && (

        <div className="mt-8 flex flex-col items-center">

          <h3 className="font-semibold mb-4 text-slate-900 dark:text-white">
            Image Preview
          </h3>

          <img
            src={preview}
            alt="Preview"
            className="w-72 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700"
          />

          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="
              mt-6
              rounded-xl
              bg-blue-600
              hover:bg-blue-700
              px-6
              py-3
              text-white
              font-semibold
              transition
              disabled:opacity-50
            "
          >
            {loading ? "Analyzing..." : "Analyze with AI"}
          </button>
<HealthQuote />
        </div>

      )}

    </section>
  );
}

export default UploadCard;