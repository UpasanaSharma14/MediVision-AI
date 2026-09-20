import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { Search, Eye, Download } from "lucide-react";
import api from "../../services/apiService";

function History() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  async function fetchHistory() {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/predict/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setScans(response.data);
    } catch (error) {
      console.error("Error fetching history:", error);
    } finally {
      setLoading(false);
    }
  };

  const filtered = scans.filter((scan) =>
    scan.image_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* Heading */}
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
  Scan History
</h1>

          <p className="text-slate-500 dark:text-slate-300 mt-2">
  View all your previous AI scan reports.
</p>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search
            size={18}
            className="absolute left-4 top-4 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search by image name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-2xl bg-white dark:bg-slate-900 shadow border border-slate-200 dark:border-slate-700">

          {loading ? (
            <div className="p-10 text-center text-slate-500">
              Loading history...
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-10 text-center text-slate-500">
              No scan history found.
            </div>
          ) : (
            <table className="w-full">

              <thead className="bg-slate-100 dark:bg-slate-800">
                <tr className="text-left">
                  <th className="p-4">Thumbnail</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Patient Name</th>
                  <th className="p-4">Prediction</th>
                  <th className="p-4">Confidence</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>

              <tbody>
                {filtered.map((scan) => (
                  <tr
                    key={scan.id}
                    className="border-t border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <td className="p-4">
                      <img
                        src={`http://127.0.0.1:8000/uploads/${scan.image_name}`}
                        alt={scan.image_name}
                        className="h-16 w-16 rounded-lg object-cover border"
                        onError={(e) => {
                          e.currentTarget.src = "/images/default-xray.png";
                        }}
                      />
                    </td>

                    <td className="p-4 text-slate-600 dark:text-slate-300">
                      {scan.created_at ? new Date(scan.created_at).toLocaleDateString() : new Date().toLocaleDateString()}
                    </td>

                    <td className="p-4 font-medium text-slate-800 dark:text-white">
                      {scan.patient_name || "Unknown Patient"}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          scan.prediction === "NORMAL"
                            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                            : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                        }`}
                      >
                        {scan.prediction}
                      </span>
                    </td>

                    <td className="p-4 font-semibold text-slate-700 dark:text-slate-300">
                      {Number(scan.confidence).toFixed(2)}%
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          scan.prediction === "NORMAL"
                            ? "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                            : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                        }`}
                      >
                        {scan.prediction === "NORMAL" ? "Cleared" : "Needs Review"}
                      </span>
                    </td>

                    <td className="p-4 flex gap-2">
                      <button
                        onClick={() =>
                          navigate("/result", {
                            state: {
                              prediction: scan.prediction,
                              confidence: scan.confidence,
                              filename: scan.image_name,
                            },
                          })
                        }
                        title="View Details"
                        className="rounded-lg bg-slate-100 dark:bg-slate-800 p-2 text-slate-700 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                      >
                        <Eye size={18} />
                      </button>

                      <button
                        onClick={async () => {
                          try {
                            const imgUrl = `http://127.0.0.1:8000/uploads/${scan.image_name}`;
                            const response = await fetch(imgUrl);
                            const blob = await response.blob();
                            const base64 = await new Promise((resolve) => {
                                const reader = new FileReader();
                                reader.onloadend = () => resolve(reader.result);
                                reader.readAsDataURL(blob);
                            });

                            const { jsPDF } = await import("jspdf");
                            const doc = new jsPDF();
                            
                            // Medical Header
                            doc.setFontSize(22);
                            doc.setTextColor(8, 145, 178); // Cyan-600
                            doc.text("MediVision AI", 105, 20, null, null, "center");
                            
                            doc.setFontSize(14);
                            doc.setTextColor(100);
                            doc.text("Automated Radiological Report", 105, 30, null, null, "center");
                            
                            doc.setLineWidth(0.5);
                            doc.setDrawColor(200);
                            doc.line(20, 35, 190, 35);
                            
                            // Patient Info
                            doc.setFontSize(12);
                            doc.setTextColor(40);
                            doc.text(`Patient Name: ${scan.patient_name || 'Unknown Patient'}`, 20, 50);
                            doc.text(`Age: ${scan.patient_age || 'N/A'}`, 150, 50);
                            doc.text(`Date of Scan: ${scan.created_at ? new Date(scan.created_at).toLocaleDateString() : new Date().toLocaleDateString()}`, 20, 60);
                            doc.text(`Report ID: #${scan.id || Math.floor(100000 + Math.random() * 900000)}`, 150, 60);
                            
                            // AI Analysis Results
                            doc.setFontSize(14);
                            doc.setTextColor(0);
                            doc.text("AI Diagnostic Findings", 20, 80);
                            doc.setLineWidth(0.2);
                            doc.line(20, 82, 70, 82);
                            
                            doc.setFontSize(12);
                            const isPneumonia = scan.prediction.toUpperCase() === "PNEUMONIA";
                            doc.setTextColor(isPneumonia ? 220 : 10, isPneumonia ? 38 : 150, isPneumonia ? 38 : 100);
                            doc.text(`Prediction: ${scan.prediction}`, 20, 95);
                            doc.setTextColor(40);
                            doc.text(`Confidence Score: ${Number(scan.confidence).toFixed(2)}%`, 20, 105);
                            
                            // Add image thumbnail
                            doc.addImage(base64, "JPEG", 20, 120, 80, 80);
                            
                            // Footer / Signature
                            doc.setDrawColor(0);
                            doc.line(130, 230, 190, 230);
                            doc.setFontSize(10);
                            doc.text("Radiologist / Attending Physician Signature", 132, 235);
                            
                            doc.save(`MediVision_Report_${(scan.patient_name || 'Patient').replace(/\s+/g, '_')}.pdf`);
                          } catch (error) {
                            console.error("PDF Generation Error", error);
                            alert("Failed to generate PDF. Could not load image.");
                          }
                        }}
                        title="Download Report"
                        className="rounded-lg bg-cyan-600 p-2 text-white hover:bg-cyan-700 transition"
                      >
                        <Download size={18} />
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>
          )}

        </div>

      </div>
    </DashboardLayout>
  );
}

export default History;