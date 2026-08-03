import { motion } from "framer-motion";
import {
  Stethoscope,
  ShieldCheck,
  HeartPulse,
  AlertTriangle,
} from "lucide-react";

export default function RecommendationCard({ prediction }) {
  const isPneumonia =
    prediction?.toUpperCase() === "PNEUMONIA";

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-lg p-8 transition-colors duration-300"
    >
      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <Stethoscope
          className="text-cyan-600 dark:text-cyan-400"
          size={28}
        />

        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
          AI Recommendation
        </h2>
      </div>

      {isPneumonia ? (
        <div className="space-y-5">

          <div className="flex gap-3">

            <AlertTriangle
              className="text-red-500 mt-1"
              size={20}
            />

            <p className="text-slate-700 dark:text-slate-300">
              Consult a physician immediately.
            </p>

          </div>

          <div className="flex gap-3">

            <HeartPulse
              className="text-red-500 mt-1"
              size={20}
            />

            <p className="text-slate-700 dark:text-slate-300">
              Further chest examination is recommended.
            </p>

          </div>

          <div className="flex gap-3">

            <ShieldCheck
              className="text-red-500 mt-1"
              size={20}
            />

            <p className="text-slate-700 dark:text-slate-300">
              AI predictions are supportive only and should not replace
              professional medical diagnosis.
            </p>

          </div>

        </div>
      ) : (
        <div className="space-y-5">

          <div className="flex gap-3">

            <ShieldCheck
              className="text-green-500 mt-1"
              size={20}
            />

            <p className="text-slate-700 dark:text-slate-300">
              No signs of pneumonia detected.
            </p>

          </div>

          <div className="flex gap-3">

            <HeartPulse
              className="text-green-500 mt-1"
              size={20}
            />

            <p className="text-slate-700 dark:text-slate-300">
              Maintain regular health checkups.
            </p>

          </div>

          <div className="flex gap-3">

            <Stethoscope
              className="text-green-500 mt-1"
              size={20}
            />

            <p className="text-slate-700 dark:text-slate-300">
              Consult a healthcare professional if symptoms persist
              despite a normal prediction.
            </p>

          </div>

        </div>
      )}
    </motion.div>
  );
}