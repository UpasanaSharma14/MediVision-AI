import { motion } from "framer-motion";
import {
  CircularProgressbar,
  buildStyles,
} from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

import {
  Brain,
  Timer,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

export default function PredictionCard({
  prediction = "PNEUMONIA",
  confidence = 99.2,
  severity = "Moderate",
  model = "ResNet50",
  time = "1.8 sec",
}) {
  const isPneumonia =
    prediction.toUpperCase() === "PNEUMONIA";

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-slate-900 rounded-3xl shadow-lg border border-slate-200 dark:border-slate-700 p-8 transition-colors duration-300"
    >
      {/* Header */}

      <div className="flex items-center justify-between mb-8">

        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
          AI Prediction
        </h2>

        {isPneumonia ? (
          <AlertTriangle
            className="text-red-500"
            size={32}
          />
        ) : (
          <CheckCircle2
            className="text-green-500"
            size={32}
          />
        )}

      </div>

      {/* Diagnosis */}

      <div className="mb-8">

        <p className="text-slate-500 dark:text-slate-300 text-sm mb-2">
          Diagnosis
        </p>

        <h1
          className={`text-4xl font-bold ${
            isPneumonia
              ? "text-red-500"
              : "text-green-500"
          }`}
        >
          {prediction}
        </h1>

      </div>

      {/* AI Confidence */}

      <div className="space-y-6">

        <div className="flex items-center justify-between">

          <div>

            <p className="font-semibold text-slate-700 dark:text-white">
              AI Confidence
            </p>

            <p className="text-sm text-slate-500 dark:text-slate-300">
              Prediction Reliability
            </p>

          </div>

          <div className="w-24 h-24">

            <CircularProgressbar
              value={confidence}
              text={`${confidence}%`}
              styles={buildStyles({
                pathColor: "#06b6d4",
                textColor: "#ffffff",
                trailColor: "#334155",
              })}
            />

          </div>

        </div>

        {/* Model */}

        <div className="flex justify-between items-center">

          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">

            <Brain
              size={18}
              className="text-cyan-500"
            />

            Model

          </div>

          <span className="font-semibold text-slate-800 dark:text-white">
            {model}
          </span>

        </div>

        {/* Processing Time */}

        <div className="flex justify-between items-center">

          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">

            <Timer
              size={18}
              className="text-cyan-500"
            />

            Processing Time

          </div>

          <span className="font-semibold text-slate-800 dark:text-white">
            {time}
          </span>

        </div>

        {/* Severity */}

        <div className="flex justify-between items-center">

          <span className="text-slate-700 dark:text-slate-300">
            Severity
          </span>

          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${
              severity === "High"
                ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                : severity === "Moderate"
                ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300"
                : "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
            }`}
          >
            {severity}
          </span>

        </div>

      </div>

      {/* Button */}

      <button
        className={`mt-10 w-full py-4 rounded-xl text-white font-semibold transition ${
          isPneumonia
            ? "bg-red-500 hover:bg-red-600"
            : "bg-green-500 hover:bg-green-600"
        }`}
      >
        View Full Report
      </button>

    </motion.div>
  );
}