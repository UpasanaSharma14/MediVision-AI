import { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import { getPredictions } from "../../services/predictionService";

function RecentScans() {
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPredictions();
  }, []);

  const fetchPredictions = async () => {
    try {
      const data = await getPredictions();

      // Show latest prediction first
      setScans(data.reverse());
    } catch (error) {
      console.error("Error fetching predictions:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm p-8">
        <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">
          Recent AI Analyses
        </h2>

        <div className="text-center text-slate-500">
          Loading recent analyses...
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm p-8">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
          Recent AI Analyses
        </h2>

      </div>

      {scans.length === 0 ? (
        <div className="text-center py-12 text-slate-500 dark:text-slate-400">
          No analyses yet.
          <br />
          Upload your first chest X-ray to get started.
        </div>
      ) : (
        <table className="w-full">

          <thead>

            <tr className="text-left text-slate-500 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">

              <th className="pb-3">Image</th>
              <th className="pb-3">Prediction</th>
              <th className="pb-3">Confidence</th>
              <th className="pb-3">Status</th>
              <th className="pb-3"></th>

            </tr>

          </thead>

          <tbody>

            {scans.map((scan) => (

              <tr
                key={scan.id}
                className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              >

                <td className="py-4 text-slate-700 dark:text-slate-200">
                  {scan.image_name}
                </td>

                <td className="font-semibold text-slate-800 dark:text-white">
                  {scan.prediction}
                </td>

                <td className="text-slate-700 dark:text-slate-200">
                  {Number(scan.confidence).toFixed(2)}%
                </td>

                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      scan.prediction === "NORMAL"
                        ? "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
                        : "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                    }`}
                  >
                    {scan.prediction === "NORMAL" ? "Normal" : "High"}
                  </span>
                </td>

                <td>
                  <button className="text-cyan-600 hover:text-cyan-500 transition">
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