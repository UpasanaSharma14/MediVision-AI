import { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import { getPredictions } from "../../services/predictionService";

function RecentScans() {
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPredictions() {
      try {
        const data = await getPredictions();
        setScans(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchPredictions();
  }, []);

  if (loading) {
    return (
      <section className="bg-white dark:bg-slate-900 rounded-3xl p-8">
        Loading recent analyses...
      </section>
    );
  }

  return (
    <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm p-8">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold">
          Recent AI Analyses
        </h2>

      </div>

      {scans.length === 0 ? (
        <div className="text-center py-12 text-slate-500">
          No analyses yet.
          <br />
          Upload your first chest X-ray to get started.
        </div>
      ) : (

        <table className="w-full">

          <thead>

            <tr>

              <th className="text-left pb-3">Image</th>
              <th className="text-left pb-3">Prediction</th>
              <th className="text-left pb-3">Confidence</th>
              <th className="text-left pb-3"></th>

            </tr>

          </thead>

          <tbody>

            {scans.map((scan) => (

              <tr key={scan.id} className="border-b">

                <td className="py-4">
                  {scan.image_name}
                </td>

                <td>
                  {scan.prediction}
                </td>

                <td>
                  {scan.confidence}%
                </td>

                <td>

                  <button className="text-cyan-600">
                    <Eye size={20} />
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      )}

    </section>
  );
}

export default RecentScans;