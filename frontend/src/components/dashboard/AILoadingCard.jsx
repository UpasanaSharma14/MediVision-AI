import { Brain, LoaderCircle } from "lucide-react";

function AILoadingCard() {
  return (
    <section className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 min-h-[520px] flex flex-col items-center justify-center">

      <Brain
        size={70}
        className="text-cyan-600 animate-pulse"
      />

      <h2 className="text-3xl font-bold mt-6">
        AI is Analyzing...
      </h2>

      <p className="text-slate-500 mt-3 text-center">
        Please wait while MediVision AI examines the chest X-ray.
      </p>

      <div className="mt-10 space-y-5 w-full max-w-sm">

        <LoadingItem text="Uploading X-ray" />
        <LoadingItem text="Pre-processing Image" />
        <LoadingItem text="Running ResNet50 Model" />
        <LoadingItem text="Detecting Lung Abnormalities" />
        <LoadingItem text="Generating Clinical Report" />

      </div>

    </section>
  );
}

function LoadingItem({ text }) {
  return (
    <div className="flex items-center gap-3">

      <LoaderCircle
        size={18}
        className="animate-spin text-cyan-600"
      />

      <span>{text}</span>

    </div>
  );
}

export default AILoadingCard;