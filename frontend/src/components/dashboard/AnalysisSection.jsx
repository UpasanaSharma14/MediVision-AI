import { useState } from "react";
import UploadCard from "./UploadCard";
import ConfidenceGauge from "./ConfidenceGauge";
import { User, Calendar, History, Upload, Activity, Clock } from "lucide-react";
import { motion } from "framer-motion";

function AnalysisSection() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  
  // Lifted state from UploadCard
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const resetAnalysis = () => {
    setResult(null);
    setPreview(null);
    setSelectedFile(null);
  };

  const saveToHistory = () => {
    alert("Saved to History!");
  };

  if (result) {
    const isPneumonia = result.prediction.toUpperCase() === "PNEUMONIA";

    return (
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-900 rounded-[2rem] shadow-sm border border-slate-200 dark:border-slate-800 p-6 lg:p-8 overflow-hidden"
      >
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8">
          
          {/* LEFT PANE: Uploaded X-ray */}
          <div className="flex flex-col h-full space-y-4">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <Activity size={22} className="text-cyan-500" /> Active Scan
            </h3>
            <div className="relative flex-1 rounded-[1.5rem] overflow-hidden bg-slate-950 border-4 border-slate-100 dark:border-slate-800 flex items-center justify-center min-h-[400px]">
              {preview ? (
                <img 
                  src={preview} 
                  alt="Uploaded X-ray" 
                  className="max-w-full h-full object-contain absolute inset-0 m-auto" 
                />
              ) : (
                <span className="text-slate-600">No image selected</span>
              )}
            </div>
          </div>

          {/* RIGHT PANE: Results & Patient Info */}
          <div className="flex flex-col h-full space-y-6">
            
            {/* AI Result Card */}
            <div className={`p-6 rounded-[1.5rem] border ${
              isPneumonia 
                ? 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-900' 
                : 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900'
            } flex items-center justify-between`}>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  AI Diagnosis
                </p>
                <h2 className={`text-3xl font-extrabold mt-1 ${
                  isPneumonia ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'
                }`}>
                  {result.prediction}
                </h2>
                <div className="flex items-center gap-2 mt-3 text-sm font-medium text-slate-600 dark:text-slate-300">
                  <Clock size={16} /> 1.8 sec processing
                </div>
              </div>
              <div className="shrink-0 scale-90 sm:scale-100">
                <ConfidenceGauge confidence={result.confidence} />
              </div>
            </div>

            {/* Quick Patient Info Form */}
            <div className="flex-1 bg-slate-50 dark:bg-slate-800/50 rounded-[1.5rem] p-6 border border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">
                Attach Patient Details
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Patient Name
                  </label>
                  <div className="relative">
                    <User size={18} className="absolute left-3.5 top-3 text-slate-400" />
                    <input 
                      type="text" 
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition" 
                      placeholder="e.g. John Doe" 
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Age
                    </label>
                    <input 
                      type="number" 
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition" 
                      placeholder="45" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Date
                    </label>
                    <div className="relative">
                      <Calendar size={18} className="absolute left-3.5 top-3 text-slate-400" />
                      <input 
                        type="date" 
                        defaultValue={new Date().toISOString().split('T')[0]}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition" 
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button 
                onClick={saveToHistory} 
                className="flex-1 flex items-center justify-center gap-2 bg-cyan-600 text-white py-3.5 rounded-xl hover:bg-cyan-700 font-semibold shadow-lg shadow-cyan-600/20 transition-all active:scale-95"
              >
                <History size={18} /> Save to History
              </button>
              <button 
                onClick={resetAnalysis} 
                className="flex-1 flex items-center justify-center gap-2 border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-white py-3.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 font-semibold transition-all active:scale-95"
              >
                <Upload size={18} /> Analyze New Scan
              </button>
            </div>
            
          </div>
        </div>
      </motion.section>
    );
  }

  return (
    <section className="flex justify-center w-full">
      <div className="w-full xl:max-w-4xl transition-all duration-500 ease-in-out">
        <UploadCard
          setResult={setResult}
          loading={loading}
          setLoading={setLoading}
          selectedFile={selectedFile}
          setSelectedFile={setSelectedFile}
          preview={preview}
          setPreview={setPreview}
        />
      </div>
    </section>
  );
}

export default AnalysisSection;
