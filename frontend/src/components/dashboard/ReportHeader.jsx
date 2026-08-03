import { motion } from "framer-motion";
import { Brain, ShieldCheck } from "lucide-react";

function ReportHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-between border-b border-slate-200 pb-6"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg">
          <Brain className="text-white" size={32} />
        </div>

        <div>
          <h2 className="text-3xl font-bold text-slate-900">
            AI Clinical Report
          </h2>

          <p className="mt-1 text-slate-500">
            Automated chest X-ray analysis powered by AI
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2">
        <ShieldCheck className="text-emerald-600" size={18} />
        <span className="font-semibold text-emerald-700">
          VERIFIED
        </span>
      </div>
    </motion.div>
  );
}

export default ReportHeader;