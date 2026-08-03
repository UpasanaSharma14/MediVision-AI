import {
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

function ClinicalRecommendation({ prediction, confidence }) {

  const pneumonia =
    prediction?.toUpperCase() === "PNEUMONIA";

  return (

    <div className="mt-8 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-6 transition-colors duration-300">

      <h3 className="text-xl font-bold mb-5 text-slate-800 dark:text-white">
        Clinical Recommendation
      </h3>

      <div className="space-y-5">

        {/* Diagnosis */}
        <div className="flex items-center gap-3">

          {pneumonia ? (
            <AlertTriangle className="text-red-500" size={22} />
          ) : (
            <CheckCircle2 className="text-green-500" size={22} />
          )}

          <span className="text-slate-700 dark:text-slate-300 font-medium">

            {pneumonia
              ? "Possible Pneumonia Detected"
              : "No Pneumonia Detected"}

          </span>

        </div>

        {/* Confidence */}
        <div className="flex items-center gap-3">

          <CheckCircle2
            className="text-cyan-600 dark:text-cyan-400"
            size={22}
          />

          <span className="text-slate-700 dark:text-slate-300">

            AI Confidence:
            <span className="ml-2 font-semibold text-slate-900 dark:text-white">
              {confidence}%
            </span>

          </span>

        </div>

        {/* Recommendation */}
        <div className="flex items-center gap-3">

          <CheckCircle2
            className="text-cyan-600 dark:text-cyan-400"
            size={22}
          />

          <span className="text-slate-700 dark:text-slate-300">
            Recommend Radiologist Review
          </span>

        </div>

        {/* Confirmation */}
        <div className="flex items-center gap-3">

          <CheckCircle2
            className="text-cyan-600 dark:text-cyan-400"
            size={22}
          />

          <span className="text-slate-700 dark:text-slate-300">
            Confirm Before Patient Record
          </span>

        </div>

      </div>

    </div>

  );

}

export default ClinicalRecommendation;