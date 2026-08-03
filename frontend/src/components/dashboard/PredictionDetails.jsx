import {
  CalendarDays,
  Clock3,
  Brain,
  Download,
} from "lucide-react";
import { generateReport } from "../../utils/generateReport";

export default function PredictionDetails({ result, image }) {
  if (!result) return null;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-lg border border-slate-200 dark:border-slate-700 p-8 transition-colors duration-300">

      <h2 className="text-2xl font-bold mb-8 text-slate-800 dark:text-white">
        Prediction Details
      </h2>

      {image && (
        <div className="mb-8">
          <img
            src={image}
            alt="Uploaded X-ray"
            className="w-full rounded-2xl border border-slate-200 dark:border-slate-700"
          />
        </div>
      )}

      <div className="space-y-5">

        <div className="flex justify-between items-center">

          <span className="font-medium text-slate-700 dark:text-slate-300">
            Prediction
          </span>

          <span
            className={`font-bold ${
              result.prediction === "NORMAL"
                ? "text-green-600 dark:text-green-400"
                : "text-red-600 dark:text-red-400"
            }`}
          >
            {result.prediction}
          </span>

        </div>

        <div className="flex justify-between items-center">

          <span className="font-medium text-slate-700 dark:text-slate-300">
            Confidence
          </span>

          <span className="font-semibold text-slate-900 dark:text-white">
            {result.confidence}%
          </span>

        </div>

        <div className="flex justify-between items-center">

          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <Brain size={18} />
            Model
          </div>

          <span className="text-slate-900 dark:text-white">
            ResNet50
          </span>

        </div>

        <div className="flex justify-between items-center">

          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <CalendarDays size={18} />
            Date
          </div>

          <span className="text-slate-900 dark:text-white">
            {new Date().toLocaleDateString()}
          </span>

        </div>

        <div className="flex justify-between items-center">

          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <Clock3 size={18} />
            Time
          </div>

          <span className="text-slate-900 dark:text-white">
            {new Date().toLocaleTimeString()}
          </span>

        </div>

      </div>

      <button
        onClick={() => generateReport(result)}
        className="mt-8 w-full bg-cyan-600 hover:bg-cyan-700 transition text-white py-4 rounded-xl font-semibold flex justify-center items-center gap-2"
      >
        <Download size={18} />
        Download PDF Report
      </button>

    </div>
  );
}