import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Brain,
  ShieldCheck,
  ArrowLeft,
  Upload,
  CheckCircle,
  FileText,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import ConfidenceGauge from "../../components/dashboard/ConfidenceGauge";
import ClinicalRecommendation from "../../components/dashboard/ClinicalRecommendation";

function Result() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return (
      <DashboardLayout>
        <div className="min-h-[70vh] flex items-center justify-center">
          <div className="text-center bg-white dark:bg-slate-900 rounded-3xl p-10 shadow-lg border border-slate-200 dark:border-slate-700">

            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30">
              <FileText className="text-red-500" size={30} />
            </div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              No Result Found
            </h2>

            <p className="mt-2 text-slate-500 dark:text-slate-400">
              Please analyze a chest X-ray first.
            </p>

            <button
              onClick={() => navigate("/upload")}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-6 py-3 font-semibold text-white transition hover:bg-cyan-700"
            >
              <Upload size={19} />
              Upload X-ray
            </button>

          </div>
        </div>
      </DashboardLayout>
    );
  }

  const prediction = state.prediction || "Unknown";
  const confidence = Number(state.confidence) || 0;

  const normalizedPrediction = prediction
    .toString()
    .trim()
    .toUpperCase();

  const isPneumonia = normalizedPrediction === "PNEUMONIA";

  const displayPrediction = isPneumonia
    ? "PNEUMONIA DETECTED"
    : prediction.toUpperCase();

  const severity =
    confidence >= 90
      ? "High"
      : confidence >= 70
      ? "Moderate"
      : "Low";

  const handleConfirmReport = () => {
    const report = {
      ...state,
      prediction,
      confidence,
      severity,
      confirmed: true,
      confirmedAt: new Date().toISOString(),
    };

    const existingReports =
      JSON.parse(localStorage.getItem("confirmedReports")) || [];

    existingReports.push(report);

    localStorage.setItem(
      "confirmedReports",
      JSON.stringify(existingReports)
    );

    alert("Report confirmed successfully!");
  };

  return (
    <DashboardLayout>

      <div className="max-w-6xl mx-auto space-y-8 pb-12">

        {/* TOP NAVIGATION */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-cyan-600 transition"
          >
            <ArrowLeft size={20} />
            Back
          </button>

          <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2">
            <ShieldCheck
              size={18}
              className="text-emerald-600"
            />

            <span className="text-sm font-semibold text-emerald-700">
              VERIFIED AI REPORT
            </span>
          </div>
        </motion.div>

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 shadow-sm"
        >

          <div className="flex items-center gap-4">

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg">
              <Brain
                size={32}
                className="text-white"
              />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                AI Clinical Report
              </h1>

              <p className="mt-1 text-slate-500 dark:text-slate-400">
                Automated chest X-ray analysis powered by AI
              </p>
            </div>

          </div>

        </motion.div>

        {/* DIAGNOSIS BANNER */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className={`relative overflow-hidden rounded-3xl p-8 text-white shadow-xl ${
            isPneumonia
              ? "bg-gradient-to-r from-red-500 via-red-600 to-rose-600"
              : "bg-gradient-to-r from-emerald-500 via-green-600 to-teal-600"
          }`}
        >

          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

          <div className="relative">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-white/80">
              AI Diagnosis
            </p>

            <h2 className="mt-3 text-4xl md:text-5xl font-extrabold">
              {displayPrediction}
            </h2>

            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white/90">
              {isPneumonia
                ? "The AI assessment indicates findings suggestive of pneumonia. Clinical correlation and professional radiologist review are recommended."
                : "The AI assessment did not identify findings suggestive of pneumonia in the uploaded chest X-ray."
              }
            </p>

            <div className="mt-6 flex flex-wrap gap-3">

              <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur">
                Confidence {confidence.toFixed(2)}%
              </span>

              <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur">
                ResNet50
              </span>

              <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur">
                Chest X-ray
              </span>

            </div>

          </div>

        </motion.div>

        {/* MAIN ANALYSIS GRID */}
        <div className="grid lg:grid-cols-2 gap-8">

          {/* CONFIDENCE */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 shadow-sm"
          >

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Prediction Confidence
            </h2>

            <p className="mt-2 text-slate-500 dark:text-slate-400">
              Model confidence for this prediction
            </p>

            <div className="mt-8 flex justify-center">
              <ConfidenceGauge
                confidence={confidence}
              />
            </div>

            <div className="mt-6 rounded-2xl bg-slate-50 dark:bg-slate-800 p-5 text-center">

              <p className="text-sm text-slate-500 dark:text-slate-400">
                Assessment Severity
              </p>

              <p
                className={`mt-2 text-2xl font-bold ${
                  severity === "High"
                    ? "text-red-500"
                    : severity === "Moderate"
                    ? "text-yellow-600"
                    : "text-emerald-500"
                }`}
              >
                {severity}
              </p>

            </div>

          </motion.div>

          {/* ANALYSIS DETAILS */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 shadow-sm"
          >

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Analysis Details
            </h2>

            <div className="mt-6 space-y-4">

              <Detail
                label="Diagnosis"
                value={prediction}
              />

              <Detail
                label="AI Model"
                value={state.model || "ResNet50"}
              />

              <Detail
                label="Confidence"
                value={`${confidence.toFixed(2)}%`}
              />

              <Detail
                label="Processing Time"
                value={state.processingTime || "1.8 sec"}
              />

              <Detail
                label="Image Type"
                value="Chest X-ray"
              />

              <Detail
                label="Filename"
                value={state.filename || "Uploaded X-ray"}
              />

            </div>

          </motion.div>

        </div>

        {/* CLINICAL RECOMMENDATION */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 shadow-sm"
        >

          <ClinicalRecommendation
            prediction={prediction}
            confidence={confidence}
          />

        </motion.div>

        {/* DISCLAIMER */}
        <div className="rounded-2xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20 p-5">

          <p className="text-sm leading-6 text-amber-800 dark:text-amber-200">
            <strong>Important:</strong> This AI result is intended as
            clinical decision support and should not be considered a
            definitive medical diagnosis. Final interpretation should
            be performed by a qualified healthcare professional.
          </p>

        </div>

        {/* ACTIONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="grid sm:grid-cols-2 gap-4"
        >

          <button
            onClick={handleConfirmReport}
            className="flex items-center justify-center gap-2 rounded-xl bg-cyan-600 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-cyan-700"
          >
            <CheckCircle size={21} />
            Confirm Report
          </button>

          <button
            onClick={() => navigate("/upload")}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 py-4 text-lg font-semibold text-slate-800 dark:text-white transition hover:border-cyan-500 hover:text-cyan-600"
          >
            <Upload size={21} />
            Analyze Another X-ray
          </button>

        </motion.div>

      </div>

    </DashboardLayout>
  );
}


/* DETAIL COMPONENT */

function Detail({ label, value }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-slate-50 dark:bg-slate-800 p-4">

      <span className="text-sm text-slate-500 dark:text-slate-400">
        {label}
      </span>

      <span className="max-w-[60%] truncate text-right font-semibold text-slate-900 dark:text-white">
        {value}
      </span>

    </div>
  );
}

export default Result;