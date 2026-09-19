function ConfidenceGauge({ confidence }) {
  const value = Math.min(
    100,
    Math.max(0, Number(confidence) || 0)
  );

  const radius = 52;
  const circumference = 2 * Math.PI * radius;

  const offset =
    circumference -
    (circumference * value) / 100;

  return (
    <div className="flex flex-col items-center">

      <div className="relative w-40 h-40">

        <svg
          className="w-40 h-40 -rotate-90"
          viewBox="0 0 120 120"
        >

          {/* Background */}
          <circle
            cx="60"
            cy="60"
            r={radius}
            stroke="currentColor"
            className="text-slate-200 dark:text-slate-700"
            strokeWidth="10"
            fill="none"
          />

          {/* Progress */}
          <circle
            cx="60"
            cy="60"
            r={radius}
            stroke="#0891B2"
            strokeWidth="10"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-1000"
          />

        </svg>

        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">

          <span className="text-4xl font-bold text-slate-800 dark:text-white">
            {value.toFixed(1)}%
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