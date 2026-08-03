import { motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  Stethoscope,
} from "lucide-react";

function DiagnosisBanner({ prediction, confidence }) {
  const pneumonia =
    prediction?.toUpperCase() === "PNEUMONIA";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={`relative overflow-hidden rounded-3xl p-8 text-white shadow-xl transition-all duration-300 ${
        pneumonia
          ? "bg-gradient-to-r from-red-500 via-red-600 to-rose-600"
          : "bg-gradient-to-r from-emerald-500 via-green-600 to-teal-600"
      }`}
    >
      {/* Glow */}
      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-3xl" />

      <div className="relative flex items-center justify-between">

        <div>

          <p className="text-white/80 text-sm uppercase tracking-[3px]">
            AI Diagnosis
          </p>

          <h1 className="mt-2 text-5xl font-extrabold">
            {prediction}
            {pneumonia ? " Detected" : ""}
          </h1>

          <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/90">

            {pneumonia
              ? "The uploaded chest X-ray demonstrates imaging features that are highly suggestive of pneumonia. Clinical correlation is recommended."
              : "No radiographic evidence of pneumonia was identified. The lungs appear clear according to the AI assessment."}

          </p>

          <div className="mt-6 flex flex-wrap gap-3">

            <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur">
              Confidence {confidence}%
            </span>

            <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur">
              ResNet50
            </span>

            <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur">
              Chest X-ray
            </span>

          </div>

        </div>

        <div className="hidden lg:flex">

          {pneumonia ? (
            <AlertTriangle
              size={110}
              className="text-white/90"
            />
          ) : (
            <CheckCircle2
              size={110}
              className="text-white/90"
            />
          )}

        </div>

      </div>

      <div className="mt-8 flex items-center gap-3 border-t border-white/20 pt-5">

        <Stethoscope size={22} />

        <span className="text-lg font-medium text-white">
          AI-generated clinical decision support
        </span>

      </div>

    </motion.div>
  );
}

export default DiagnosisBanner;