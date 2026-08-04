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
    totalScans: 0,
    normalCases: 0,
    pneumoniaCases: 0,
    lastResult: "--",
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const data = await getPredictions();

      const totalScans = data.length;

      const normalCases = data.filter(
        (scan) => scan.prediction === "NORMAL"
      ).length;

      const pneumoniaCases = data.filter(
        (scan) => scan.prediction === "PNEUMONIA"
      ).length;

      const lastResult =
        totalScans > 0
          ? data[data.length - 1].prediction
          : "--";

      setStats({
        totalScans,
        normalCases,
        pneumoniaCases,
        lastResult,
      });

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">

      <StatCard
        title="Total Scans"
        value={stats.totalScans}
        icon={<Activity className="text-blue-600" />}
      />

      <StatCard
        title="Normal Cases"
        value={stats.normalCases}
        icon={<Brain className="text-green-600" />}
      />

      <StatCard
        title="Pneumonia Cases"
        value={stats.pneumoniaCases}
        icon={<AlertTriangle className="text-red-600" />}
      />

      <StatCard
        title="Last Result"
        value={stats.lastResult}
        icon={<CheckCircle className="text-emerald-500" />}
      />

    </div>
  );
}

export default StatsGrid;