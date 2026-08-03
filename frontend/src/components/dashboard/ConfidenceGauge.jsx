function ConfidenceGauge({ confidence }) {
  const value = Number(confidence).toFixed(1);

  return (
    <div className="flex flex-col items-center">

      <div className="relative w-40 h-40">

        <svg
          className="w-40 h-40 -rotate-90"
          viewBox="0 0 120 120"
        >

          {/* Background Circle */}
          <circle
            cx="60"
            cy="60"
            r="52"
            stroke="currentColor"
            className="text-slate-200 dark:text-slate-700"
            strokeWidth="10"
            fill="none"
          />

          {/* Progress Circle */}
          <circle
            cx="60"
            cy="60"
            r="52"
            stroke="#0891B2"
            strokeWidth="10"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={327}
            strokeDashoffset={
              327 - (327 * value) / 100
            }
            className="transition-all duration-1000"
          />

        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">

          <span className="text-4xl font-bold text-slate-800 dark:text-white">
            {value}%
          </span>

          <span className="text-sm text-slate-500 dark:text-slate-300">
            AI Confidence
          </span>

        </div>

      </div>

    </div>
  );
}

export default ConfidenceGauge;