import { useState } from "react";
import ConfidenceGauge from "./ConfidenceGauge";
import ClinicalRecommendation from "./ClinicalRecommendation";
import {
  Brain,
  Activity,
  MapPin,
  ShieldCheck,
  Clock,
  CheckCircle,
} from "lucide-react";

function AIResultCard({ result }) {
  const [confirmed, setConfirmed] = useState(false);

  if (!result) return null;

  const confidence = Number(result.confidence);

  const severity =
    confidence >= 90
      ? "High"
      : confidence >= 70
      ? "Medium"
      : "Low";

  const handleConfirmReport = () => {
    const confirmedReport = {
      ...result,
      severity,
      confirmed: true,
      confirmedAt: new Date().toISOString(),
    };

    // Save confirmed report
    const existingReports =
      JSON.parse(localStorage.getItem("confirmedReports")) || [];

    existingReports.push(confirmedReport);

    localStorage.setItem(
      "confirmedReports",
      JSON.stringify(existingReports)
    );

    // Show success state
    setConfirmed(true);

    console.log("Report confirmed:", confirmedReport);
  };

  return (
    <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm p-8 transition-colors duration-300">

      {/* Header */}
      <div className="flex items-center gap-3 mb-8">

        <Brain
          className="text-cyan-600 dark:text-cyan-400"
          size={32}
        />

        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            AI Clinical Assessment
          </h2>

          <p className="text-slate-500 dark:text-slate-300">
            AI-generated decision support
          </p>
        </div>

      </div>

      {/* Information Cards */}
      <div className="grid md:grid-cols-2 gap-6">

        <InfoCard
          icon={<Activity size={20} />}
          title="Finding"
          value={result.prediction}
        />

        <InfoCard
          icon={<ShieldCheck size={20} />}
          title="Confidence"
          value={`${confidence}%`}
        />

        <InfoCard
          icon={<MapPin size={20} />}
          title="Affected Region"
          value="Left Lower Lung"
        />

        <InfoCard
          icon={<Clock size={20} />}
          title="Analysis Time"
          value="1.2 sec"
        />

      </div>

      {/* Confidence */}
      <div className="mt-10 flex justify-center">
        <ConfidenceGauge confidence={confidence} />
      </div>

      {/* Severity */}
      <div className="mt-8 rounded-2xl border border-red-200 dark:border-red-700 bg-red-50 dark:bg-red-900/20 p-5">

        <p className="text-sm text-slate-500 dark:text-slate-300">
          Severity
        </p>

        <h2 className="text-3xl font-bold text-red-600 dark:text-red-400">
          {severity}
        </h2>

        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Immediate radiologist review is recommended.
        </p>

      </div>

      {/* Recommendation */}
      <ClinicalRecommendation
        prediction={result.prediction}
        confidence={confidence}
      />

      {/* Confirm Button */}
      <button
        onClick={handleConfirmReport}
        disabled={confirmed}
        className={`
          mt-8
          w-full
          rounded-xl
          py-4
          text-white
          text-lg
          font-semibold
          transition
          flex
          items-center
          justify-center
          gap-2
          ${
            confirmed
              ? "bg-emerald-600 cursor-default"
              : "bg-cyan-600 hover:bg-cyan-700"
          }
        `}
      >
        {confirmed ? (
          <>
            <CheckCircle size={22} />
            Report Confirmed
          </>
        ) : (
          "Confirm Report"
        )}
      </button>

    </section>
  );
}

function InfoCard({ icon, title, value }) {
  return (
    <div className="rounded-2xl bg-slate-50 dark:bg-slate-800 p-5 transition-colors duration-300">

      <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400">
        {icon}

        <span className="font-semibold">
          {title}
        </span>
      </div>

      <h3 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
        {value}
      </h3>

    </div>
  );
}

export default AIResultCard;