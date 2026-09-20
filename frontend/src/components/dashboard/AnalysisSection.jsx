import { useState } from "react";
import UploadCard from "./UploadCard";
import ConfidenceGauge from "./ConfidenceGauge";
import { User, Calendar, History, Upload, Activity, Clock, CheckCircle2, Download, Loader2, Edit3, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import jsPDF from "jspdf";
import { confirmAnalysis } from "../../services/predictionService";
import { useActiveScan } from "../../context/ActiveScanContext";
import { useNotifications } from "../../context/NotificationsContext";

function AnalysisSection() {
  const [loading, setLoading] = useState(false);
  const [confirming, setConfirming] = useState(false);
  
  // Use Global State to persist across navigation
  const {
    result, setResult,
    preview, setPreview,
    selectedFile, setSelectedFile,
    patientName, setPatientName,
    patientAge, setPatientAge,
    patientDate, setPatientDate,
    isConfirmed, setIsConfirmed,
    resetScan
  } = useActiveScan();

  const { addNotification } = useNotifications();

  const handleConfirm = async () => {
    if (!patientName || !patientAge) {
      alert("Please enter patient name and age.");
      return;
    }
    
    try {
      setConfirming(true);
      await confirmAnalysis({
        image_name: result.filename,
        prediction: result.prediction,
        confidence: result.confidence,
        patient_name: patientName,
        patient_age: patientAge
      });
      setIsConfirmed(true);
      addNotification(
        "Report Confirmed",
        `Patient ${patientName}'s scan saved to history.`,
        "success"
      );
    } catch (error) {
      alert("Failed to confirm and save the report.");
    } finally {
      setConfirming(false);
    }
  };

  const generatePDF = () => {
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
    doc.text(`Patient Name: ${patientName}`, 20, 50);
    doc.text(`Age: ${patientAge}`, 150, 50);
    doc.text(`Date of Scan: ${patientDate}`, 20, 60);
    doc.text(`Report ID: #${Math.floor(100000 + Math.random() * 900000)}`, 150, 60);
    
    // AI Analysis Results
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text("AI Diagnostic Findings", 20, 80);
    doc.setLineWidth(0.2);
    doc.line(20, 82, 70, 82);
    
    doc.setFontSize(12);
    const isPneumonia = result.prediction.toUpperCase() === "PNEUMONIA";
    doc.setTextColor(isPneumonia ? 220 : 10, isPneumonia ? 38 : 150, isPneumonia ? 38 : 100);
    doc.text(`Prediction: ${result.prediction}`, 20, 95);
    doc.setTextColor(40);
    doc.text(`Confidence Score: ${Number(result.confidence).toFixed(2)}%`, 20, 105);
    
    // Add image thumbnail
    if (preview) {
      try {
        doc.addImage(preview, "JPEG", 20, 120, 80, 80);
      } catch (e) {
        console.warn("Could not add image to PDF", e);
      }
    }
    
    // Footer / Signature
    doc.setDrawColor(0);
    doc.line(130, 230, 190, 230);
    doc.setFontSize(10);
    doc.text("Radiologist / Attending Physician Signature", 132, 235);
    
    doc.save(`MediVision_Report_${patientName.replace(/\s+/g, '_')}.pdf`);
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

            {/* Patient Info Form */}
            <div className="flex-1 bg-slate-50 dark:bg-slate-800/50 rounded-[1.5rem] p-6 border border-slate-200 dark:border-slate-700 relative">
              
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">
                Patient Details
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
                      value={patientName}
                      disabled={isConfirmed}
                      onChange={(e) => setPatientName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition disabled:opacity-60" 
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
                      value={patientAge}
                      disabled={isConfirmed}
                      onChange={(e) => setPatientAge(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition disabled:opacity-60" 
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
                        value={patientDate}
                        disabled={isConfirmed}
                        onChange={(e) => setPatientDate(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition disabled:opacity-60" 
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button 
                onClick={handleConfirm}
                disabled={confirming || isConfirmed}
                className={`flex-1 flex items-center justify-center gap-2 text-white py-3.5 rounded-xl font-semibold shadow-lg transition-all active:scale-95 disabled:cursor-not-allowed ${
                  isConfirmed 
                    ? 'bg-emerald-500 shadow-emerald-500/20' 
                    : 'bg-cyan-600 hover:bg-cyan-700 shadow-cyan-600/20 disabled:opacity-70'
                }`}
              >
                {confirming ? (
                  <Loader2 className="animate-spin" size={18} />
                ) : isConfirmed ? (
                  <Check size={18} />
                ) : (
                  <History size={18} />
                )} 
                {confirming ? "Saving..." : isConfirmed ? "Confirmed! ✅" : "Confirm & Finalize"}
              </button>
              
              {!isConfirmed ? (
                <button 
                  onClick={resetScan} 
                  className="flex-1 flex items-center justify-center gap-2 border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-white py-3.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 font-semibold transition-all active:scale-95"
                >
                  <Upload size={18} /> Analyze New Scan
                </button>
              ) : (
                <button 
                  onClick={generatePDF}
                  className="flex-1 flex items-center justify-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-3.5 rounded-xl font-bold hover:bg-slate-800 dark:hover:bg-slate-100 transition-all active:scale-95"
                >
                  <Download size={18} /> Download PDF
                </button>
              )}
            </div>
            
            {isConfirmed && (
               <div className="flex justify-center mt-2">
                 <button 
                    onClick={resetScan}
                    className="text-sm font-semibold text-cyan-600 dark:text-cyan-400 hover:underline"
                 >
                   Clear & Analyze New Scan
                 </button>
               </div>
            )}
            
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
