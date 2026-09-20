import { useEffect, useState } from "react";
import {
  Activity,
  Brain,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";

import StatCard from "./StatCard";
import { getPredictions } from "../../services/predictionService";

function StatsGrid() {
  const [stats, setStats] = useState({
    totalScansToday: 0,
    normalScans: 0,
    positiveDetections: 0,
    avgConfidence: "--",
  });

  useEffect(() => {
    fetchStats();
  }, []);

  async function fetchStats() {
    try {
      const data = await getPredictions();

      // For mock purposes, assume all returned scans are "today"
      const totalScansToday = data.length;

      const normalScans = data.filter(
        (scan) => scan.prediction === "NORMAL"
      ).length;

      const positiveDetections = data.filter(
        (scan) => scan.prediction === "PNEUMONIA"
      ).length;
      
      let avgConfidence = "--";
      if (data.length > 0) {
        const totalConf = data.reduce((acc, curr) => acc + (Number(curr.confidence) || 0), 0);
        avgConfidence = (totalConf / data.length).toFixed(1) + "%";
      }

      setStats({
        totalScansToday,
        normalScans,
        positiveDetections,
        avgConfidence,
      });

    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

      <StatCard
        title="Total Scans Today"
        value={stats.totalScansToday}
        icon={<Activity className="text-blue-600" />}
      />

      <StatCard
        title="Positive Detections"
        value={stats.positiveDetections}
        icon={<AlertTriangle className="text-red-600" />}
      />

      <StatCard
        title="Normal Scans"
        value={stats.normalScans}
        icon={<CheckCircle className="text-emerald-500" />}
      />

      <StatCard
        title="Avg. Confidence"
        value={stats.avgConfidence}
        icon={<Brain className="text-cyan-600" />}
      />

    </div>
  );
}

export default StatsGrid;