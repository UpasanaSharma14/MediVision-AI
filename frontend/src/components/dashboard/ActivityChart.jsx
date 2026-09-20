import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp } from "lucide-react";

function ActivityChart() {
  const data = [
    { name: "Mon", scans: 12 },
    { name: "Tue", scans: 19 },
    { name: "Wed", scans: 15 },
    { name: "Thu", scans: 22 },
    { name: "Fri", scans: 28 },
    { name: "Sat", scans: 14 },
    { name: "Sun", scans: 8 },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm p-6 lg:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">
            Weekly Scan Activity
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            X-rays analyzed over the last 7 days
          </p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 px-3 py-1.5 rounded-full text-sm font-semibold">
          <TrendingUp size={16} /> +12%
        </div>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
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
            />
            <Tooltip 
              cursor={{ fill: "#f1f5f9" }} 
              contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)' }}
            />
            <Bar dataKey="scans" fill="#0891b2" radius={[6, 6, 0, 0]} barSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ActivityChart;
