import { Eye } from "lucide-react";

const scans = [
  {
    id: 1,
    image: "Chest_Xray_001.png",
    result: "PNEUMONIA",
    confidence: "99.21%",
    date: "Today",
    status: "High",
  },
  {
    id: 2,
    image: "Chest_Xray_002.png",
    result: "NORMAL",
    confidence: "98.74%",
    date: "Yesterday",
    status: "Normal",
  },
  {
    id: 3,
    image: "Chest_Xray_003.png",
    result: "PNEUMONIA",
    confidence: "96.55%",
    date: "2 Days Ago",
    status: "High",
  },
];

function RecentScans() {
  return (
    <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm p-8 transition-colors duration-300">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
          Recent AI Analyses
        </h2>

        <button className="text-cyan-600 hover:text-cyan-500 font-semibold">
          View All
        </button>

      </div>

      <table className="w-full">

        <thead>

          <tr className="text-left text-slate-500 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">

            <th className="pb-3">Image</th>
            <th className="pb-3">Prediction</th>
            <th className="pb-3">Confidence</th>
            <th className="pb-3">Date</th>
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
                {scan.image}
              </td>

              <td className="font-semibold text-slate-800 dark:text-white">
                {scan.result}
              </td>

              <td className="text-slate-700 dark:text-slate-200">
                {scan.confidence}
              </td>

              <td className="text-slate-700 dark:text-slate-200">
                {scan.date}
              </td>

              <td>

                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    scan.status === "High"
                      ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                      : "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
                  }`}
                >
                  {scan.status}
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

    </section>
  );
}

export default RecentScans;