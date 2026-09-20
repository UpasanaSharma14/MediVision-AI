import { useState, useEffect } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";
import { Activity } from "lucide-react";

// 1. Mock Data Generation
const generateMockData = () => {
  const data = [];
  const now = new Date();
  
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    
    // Simulate realistic daily variations
    // Weekends might have slightly lower volume, etc.
    const isWeekend = d.getDay() === 0 || d.getDay() === 6;
    const baseVolume = isWeekend ? 15 : 35;
    
    // Randomize total between baseVolume and baseVolume + 20
    const total = baseVolume + Math.floor(Math.random() * 20);
    
    // Positives are typically 15-30% of total scans in this mock scenario
    const positive = Math.floor(total * (Math.random() * 0.15 + 0.15));
    
    data.push({
      dateStr: d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      total,
      positive
    });
  }
  return data;
};

function TrendsChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    // Load mock data on mount
    setData(generateMockData());
  }, []);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm p-6 lg:p-8 flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">
            30-Day Analysis
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Total Scans vs. Positive Detections
          </p>
        </div>
        
        <div className="flex items-center gap-2 bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 px-3 py-1.5 rounded-full text-sm font-semibold">
          <Activity size={16} /> Insight
        </div>
      </div>

      {/* Softer Container Styling for plotting area */}
      <div className="w-full min-h-[350px] bg-slate-50/50 dark:bg-slate-800/20 rounded-[1.5rem] p-4 sm:p-6 border border-slate-100 dark:border-slate-800/50 transition-all duration-300">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
            <defs>
              <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#1e3a8a" stopOpacity={0.3} /> {/* Navy Blue */}
                <stop offset="95%" stopColor="#1e3a8a" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorPositive" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0d9488" stopOpacity={0.4} /> {/* Teal */}
                <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#cbd5e1" strokeOpacity={0.5} />
            <XAxis 
              dataKey="dateStr" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: "#64748b", fontSize: 12 }} 
              dy={10}
              minTickGap={25}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: "#64748b", fontSize: 12 }} 
              allowDecimals={false}
            />
            <Tooltip 
              cursor={{ stroke: "#94a3b8", strokeWidth: 1, strokeDasharray: "3 3", fill: "transparent" }}
              contentStyle={{ 
                borderRadius: '1rem', 
                border: 'none', 
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                fontWeight: 'bold',
                color: '#334155'
              }}
              formatter={(value, name) => [value, name === "total" ? "Total Scans" : "Positive Detections"]}
            />
            {/* Clean Legend at the top */}
            <Legend 
              verticalAlign="top" 
              height={36} 
              iconType="circle" 
              formatter={(value) => <span className="text-slate-600 dark:text-slate-300 font-semibold">{value === 'total' ? 'Total Scans' : 'Positive Detections'}</span>}
            />
            
            {/* Smooth Monotone Curves with Gradients */}
            <Area 
              type="monotone" 
              dataKey="total" 
              stroke="#1e3a8a" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorTotal)" 
            />
            <Area 
              type="monotone" 
              dataKey="positive" 
              stroke="#0d9488" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorPositive)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default TrendsChart;
