import { BrainCircuit } from "lucide-react";

function AnalyzeButton({ onAnalyze, loading }) {
  return (
    <div className="mt-8 flex justify-center">
      <button
        onClick={onAnalyze}
        disabled={loading}
        className="
          flex items-center gap-3
          rounded-xl
          bg-cyan-600
          hover:bg-cyan-700
          disabled:bg-slate-500
          disabled:cursor-not-allowed
          px-8 py-4
          text-lg font-semibold
          text-white
          shadow-lg
          transition-all duration-300
        "
      >
        <BrainCircuit size={24} />

        {loading ? "Analyzing..." : "Analyze Scan"}
      </button>
    </div>
  );
}

export default AnalyzeButton;