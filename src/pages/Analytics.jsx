import React from 'react';
import { 
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, 
  PieChart, Pie, Cell, XAxis, YAxis, Tooltip, CartesianGrid, Legend 
} from 'recharts';
import { TrendingUp, Sparkles, Activity, Layers, Target } from 'lucide-react';

// Data Sets
const salesTrendData = [
  { month: 'Jan', sales: 12000, target: 10000 },
  { month: 'Feb', sales: 15000, target: 12000 },
  { month: 'Mar', sales: 18000, target: 15000 },
  { month: 'Apr', sales: 16000, target: 15000 },
  { month: 'May', sales: 22000, target: 18000 },
  { month: 'Jun', sales: 26000, target: 20000 },
];

const categoryData = [
  { name: 'Electronics', value: 45, color: '#06b6d4' }, // Cyan
  { name: 'Displays', value: 25, color: '#6366f1' },    // Indigo
  { name: 'Audio', value: 20, color: '#ec4899' },       // Pink
  { name: 'Accessories', value: 10, color: '#10b981' }, // Emerald
];

const userAcquisitionData = [
  { day: 'Mon', organic: 120, referral: 80, direct: 50 },
  { day: 'Tue', organic: 150, referral: 95, direct: 60 },
  { day: 'Wed', organic: 180, referral: 110, direct: 75 },
  { day: 'Thu', organic: 140, referral: 90, direct: 65 },
  { day: 'Fri', organic: 210, referral: 130, direct: 90 },
  { day: 'Sat', organic: 250, referral: 160, direct: 110 },
  { day: 'Sun', organic: 230, referral: 140, direct: 100 },
];

// Custom Glowing Tooltip Component
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-3.5 bg-slate-900/95 border border-cyan-500/30 rounded-2xl shadow-xl shadow-cyan-500/10 backdrop-blur-xl text-xs space-y-1.5">
        <p className="font-extrabold text-cyan-300 uppercase tracking-wider border-b border-cyan-500/20 pb-1">
          {label}
        </p>
        {payload.map((entry, index) => (
          <div key={`item-${index}`} className="flex items-center justify-between gap-4 font-semibold text-slate-200">
            <span className="flex items-center gap-1.5" style={{ color: entry.color }}>
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
              {entry.name}:
            </span>
            <span className="font-mono text-white">${entry.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const Analytics = () => {
  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-cyan-500/20">
        <div>
          <div className="flex items-center gap-2">
            <Activity className="w-6 h-6 text-indigo-600 dark:text-cyan-400 animate-pulse" />
            <h1 className="text-2xl font-black tracking-wider uppercase bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-600 dark:from-cyan-400 dark:via-purple-400 dark:to-pink-500 bg-clip-text text-transparent">
              Analytics & Intelligence
            </h1>
          </div>
          <p className="text-xs font-semibold text-slate-500 dark:text-cyan-400/70 mt-1">
            Real-time telemetry, revenue projection, and traffic source attribution.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-indigo-50 dark:bg-slate-800/80 border border-indigo-500/20 dark:border-cyan-500/30">
          <Sparkles className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
          <span className="text-xs font-bold text-indigo-950 dark:text-cyan-200 uppercase tracking-wider">
            Live Stream Active
          </span>
        </div>
      </div>

      {/* Top Grid: Main Sales Chart & Category Pie */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Sales vs Target (Area Chart) */}
        <div className="lg:col-span-2 p-6 bg-white/80 dark:bg-slate-900/80 rounded-3xl border border-slate-200/80 dark:border-cyan-500/20 shadow-xl backdrop-blur-xl relative overflow-hidden">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-500 dark:text-cyan-400 border border-cyan-500/20">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                  Sales vs. Revenue Target
                </h3>
                <p className="text-[11px] font-medium text-slate-400 dark:text-cyan-400/70">
                  Performance against monthly target benchmarks
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs font-black px-3 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 rounded-xl self-start sm:self-center">
              <TrendingUp className="w-3.5 h-3.5" />
              +18% Ahead of Target
            </span>
          </div>

          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesTrendData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.5}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  wrapperStyle={{ paddingTop: '15px', fontSize: '12px', fontWeight: 'bold' }} 
                />
                <Area type="monotone" dataKey="sales" name="Actual Sales ($)" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                <Area type="monotone" dataKey="target" name="Monthly Target ($)" stroke="#ec4899" strokeWidth={2} strokeDasharray="5 5" fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Share Donut Chart */}
        <div className="p-6 bg-white/80 dark:bg-slate-900/80 rounded-3xl border border-slate-200/80 dark:border-cyan-500/20 shadow-xl backdrop-blur-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="p-2.5 rounded-xl bg-pink-500/10 text-pink-500 border border-pink-500/20">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                Category Share
              </h3>
            </div>
            
            <div className="h-60 w-full relative my-2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={90}
                    paddingAngle={6}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>

              {/* Center Overlay Label */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-black text-slate-900 dark:text-white">100%</span>
                <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-cyan-400/70 tracking-widest">Share</span>
              </div>
            </div>
          </div>

          {/* Custom Grid Legend */}
          <div className="grid grid-cols-2 gap-2.5 pt-4 border-t border-slate-200/80 dark:border-cyan-500/20">
            {categoryData.map((item) => (
              <div key={item.name} className="flex items-center gap-2 p-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                <span className="w-3 h-3 rounded-md shrink-0" style={{ backgroundColor: item.color }} />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold text-slate-700 dark:text-cyan-200 truncate">{item.name}</p>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">{item.value}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Bottom Grid: Traffic Source Stacked Bar Chart */}
      <div className="p-6 bg-white/80 dark:bg-slate-900/80 rounded-3xl border border-slate-200/80 dark:border-cyan-500/20 shadow-xl backdrop-blur-xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
            Traffic Acquisition Breakdown
          </h3>
          <span className="text-[11px] font-bold text-slate-400 dark:text-cyan-400/70 uppercase tracking-widest">
            Weekly Cycle
          </span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={userAcquisitionData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
              <XAxis dataKey="day" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ paddingTop: '15px', fontSize: '12px', fontWeight: 'bold' }} />
              <Bar dataKey="organic" name="Organic Search" stackId="a" fill="#06b6d4" radius={[0, 0, 4, 4]} />
              <Bar dataKey="referral" name="Referrals" stackId="a" fill="#6366f1" />
              <Bar dataKey="direct" name="Direct Visits" stackId="a" fill="#ec4899" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};

export default Analytics;