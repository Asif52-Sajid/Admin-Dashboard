import React from 'react';
import { DollarSign, Users, ShoppingBag, TrendingUp, Sparkles, Activity, ArrowUpRight, Clock } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import StatCard from '../components/StatCard';

const chartData = [
  { month: 'Jan', revenue: 4000, orders: 240 },
  { month: 'Feb', revenue: 5200, orders: 310 },
  { month: 'Mar', revenue: 4800, orders: 280 },
  { month: 'Apr', revenue: 6100, orders: 390 },
  { month: 'May', revenue: 7400, orders: 480 },
  { month: 'Jun', revenue: 8900, orders: 560 },
  { month: 'Jul', revenue: 9500, orders: 620 },
];

const recentActivities = [
  { id: 1, title: 'New enterprise client onboarded', time: '10m ago', value: '+$12,400', color: 'text-emerald-500 bg-emerald-500/10' },
  { id: 2, title: 'Server capacity scaled up (+40%)', time: '1h ago', value: 'System', color: 'text-cyan-500 bg-cyan-500/10' },
  { id: 3, title: 'Batch order #ORD-9812 fulfilled', time: '2h ago', value: '84 items', color: 'text-indigo-500 bg-indigo-500/10' },
];

// Custom Cyberpunk Tooltip for Chart
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-3.5 bg-slate-900/95 border border-cyan-500/30 rounded-2xl shadow-xl shadow-cyan-500/10 backdrop-blur-xl text-xs space-y-1.5">
        <p className="font-extrabold text-cyan-300 uppercase tracking-wider border-b border-cyan-500/20 pb-1">
          {label} 2026
        </p>
        <div className="flex items-center justify-between gap-4 font-semibold text-slate-200">
          <span className="flex items-center gap-1.5 text-cyan-400">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            Revenue:
          </span>
          <span className="font-mono text-white font-bold">${payload[0].value.toLocaleString()}</span>
        </div>
      </div>
    );
  }
  return null;
};

const Dashboard = ({ searchTerm = '' }) => {
  // Stat Card Definitions
  const stats = [
    { title: "Total Revenue", value: "$45,890.00", change: "12.5%", isIncrease: true, icon: DollarSign },
    { title: "Total Customers", value: "2,450", change: "8.2%", isIncrease: true, icon: Users },
    { title: "Total Products", value: "128", change: "2.1%", isIncrease: false, icon: ShoppingBag },
    { title: "Conversion Rate", value: "3.42%", change: "4.1%", isIncrease: true, icon: TrendingUp },
  ];

  // Optional filter applied if search bar is used
  const filteredStats = stats.filter(stat =>
    stat.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-cyan-500/20">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-indigo-600 dark:text-cyan-400 animate-pulse" />
            <h1 className="text-2xl font-black tracking-wider uppercase bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-600 dark:from-cyan-400 dark:via-purple-400 dark:to-pink-500 bg-clip-text text-transparent">
              Dashboard Overview
            </h1>
          </div>
          <p className="text-xs font-semibold text-slate-500 dark:text-cyan-400/70 mt-1">
            Welcome back! Here is what's happening with your telemetry today.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-indigo-50 dark:bg-slate-800/80 border border-indigo-500/20 dark:border-cyan-500/30 self-start sm:self-center">
          <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
          <span className="text-xs font-bold text-slate-800 dark:text-cyan-200 uppercase tracking-wider">
            System Optimal
          </span>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredStats.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      {/* Main Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Revenue Trend Area Chart */}
        <div className="lg:col-span-2 p-6 bg-white/80 dark:bg-slate-900/80 rounded-3xl border border-slate-200/80 dark:border-cyan-500/20 shadow-xl backdrop-blur-xl relative overflow-hidden">
          
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                Revenue Trend (2026)
              </h3>
              <p className="text-[11px] font-medium text-slate-400 dark:text-cyan-400/70">
                Monthly trajectory and growth trajectory
              </p>
            </div>

            <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-cyan-400 bg-indigo-50 dark:bg-slate-800 px-3 py-1 rounded-xl border border-indigo-500/10 dark:border-cyan-500/20">
              <ArrowUpRight className="w-4 h-4" />
              <span>+24% YTD</span>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#06b6d4" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Live Activity Side Panel */}
        <div className="p-6 bg-white/80 dark:bg-slate-900/80 rounded-3xl border border-slate-200/80 dark:border-cyan-500/20 shadow-xl backdrop-blur-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-cyan-500/20 mb-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                <h3 className="text-xs font-black tracking-wider uppercase text-slate-800 dark:text-cyan-300">
                  Recent Telemetry
                </h3>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>

            <div className="space-y-3">
              {recentActivities.map((act) => (
                <div key={act.id} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 transition-all hover:border-cyan-500/30">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {act.title}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                      {act.time}
                    </span>
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg ${act.color}`}>
                      {act.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="w-full mt-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-cyan-300 font-bold text-xs hover:bg-indigo-600 hover:text-white dark:hover:bg-cyan-500 dark:hover:text-slate-950 transition-all duration-300">
            View All Audit Logs
          </button>
        </div>

      </div>

    </div>
  );
};

export default Dashboard;