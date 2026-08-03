import { useState } from "react";
import UploadCard from "./UploadCard";
import AIResultCard from "./AIResultCard";
import AILoadingCard from "./AILoadingCard";
import PredictionCard from "./PredictionCard";
import RecommendationCard from "./RecommendationCard";
import PredictionDetails from "./PredictionDetails";
function AnalysisSection() {
  const [result, setResult] = useState(null);
const [loading, setLoading] = useState(false);

  return (
    <section className="grid grid-cols-1 xl:grid-cols-2 gap-8">
      <UploadCard
  setResult={setResult}
  loading={loading}
  setLoading={setLoading}
/>

     {loading ? (
  <AILoadingCard />
) : (
  <div className="space-y-6">
    <AIResultCard result={result} />

    {result && (
      <>
        <PredictionCard
          prediction={result.prediction}
          confidence={result.confidence}
          severity="Moderate"
          model="ResNet50"
          time="1.8 sec"
        />

        <RecommendationCard
  prediction={result.prediction}
/>

<PredictionDetails
  result={result}
/>
      </>
    )}
  </div>
)}
    </section>
  );
}

export default AnalysisSection;
