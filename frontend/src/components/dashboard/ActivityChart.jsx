import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, TrendingDown } from "lucide-react";
import { getPredictions } from "../../services/predictionService";
import { processWeeklyData } from "../../utils/analytics";

function ActivityChart() {
  const [data, setData] = useState([]);
  const [trend, setTrend] = useState({ text: "0%", isPositive: true });

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      // getPredictions automatically uses the active session token
      const scans = await getPredictions();
      const { chartData, trendText, isPositive } = processWeeklyData(scans);
      
      setData(chartData);
      setTrend({ text: trendText, isPositive });
    } catch (error) {
      console.error("Failed to load chart data:", error);
    }
  }

  // Calculate dynamic axis based on maximum scans
  const maxScans = data.length > 0 ? Math.max(...data.map((d) => d.scans)) : 0;
  
  let yAxisDomain = ["auto", "auto"];
  let yAxisTicks = undefined;

  if (maxScans === 0) {
    yAxisDomain = [0, 4];
    yAxisTicks = [0, 1, 2, 3, 4];
  } else if (maxScans <= 4) {
    yAxisDomain = [0, maxScans + 1];
    yAxisTicks = Array.from({ length: maxScans + 2 }, (_, i) => i);
  }

  // Shrink the height slightly if data is very low
  const chartHeight = maxScans <= 2 ? "h-56" : "h-72";

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm p-6 lg:p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">
            Weekly Scan Activity
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            X-rays analyzed over the last 7 days
          </p>
        </div>
        
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold ${
          trend.isPositive 
            ? 'bg-teal-50 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400' 
            : 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400'
        }`}>
          {trend.isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />} 
          {trend.text}
        </div>
      </div>

      {/* Softer Container Styling for plotting area */}
      <div className={`w-full ${chartHeight} bg-slate-50/50 dark:bg-slate-800/20 rounded-[1.5rem] p-4 sm:p-6 border border-slate-100 dark:border-slate-800/50 transition-all duration-300`}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#cbd5e1" strokeOpacity={0.4} />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: "#64748b", fontSize: 13 }} 
              dy={10} 
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: "#64748b", fontSize: 13 }} 
              allowDecimals={false}
              domain={yAxisDomain}
              ticks={yAxisTicks}
            />
            <Tooltip 
              cursor={{ fill: "#94a3b8", opacity: 0.1 }} 
              formatter={(value) => [value, "scans"]}
              labelFormatter={(label) => `${label}`}
              contentStyle={{ 
                borderRadius: '1rem', 
                border: 'none', 
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                fontWeight: 'bold',
                color: '#334155'
              }}
            />
            {/* Zero-Data Ghost Bars (background prop) */}
            <Bar 
              dataKey="scans" 
              fill="#14b8a6" 
              radius={[6, 6, 0, 0]} 
              barSize={40} 
              background={{ fill: '#94a3b8', fillOpacity: 0.1, radius: [6, 6, 0, 0] }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ActivityChart;
