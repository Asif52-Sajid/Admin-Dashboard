import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({ title, value, change, isIncrease, icon: Icon }) => {
  return (
    <div className="group relative p-6 bg-white/80 dark:bg-slate-900/80 rounded-3xl border border-slate-200/80 dark:border-cyan-500/20 backdrop-blur-xl shadow-sm hover:shadow-xl dark:hover:shadow-cyan-500/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
      
      {/* Decorative Subtle Background Glow */}
      <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-cyan-500/10 dark:from-cyan-500/10 dark:to-pink-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

      {/* Top Section: Title, Value & Icon */}
      <div className="flex justify-between items-start relative z-10">
        <div className="space-y-1">
          <p className="text-xs font-bold tracking-wider uppercase text-slate-500 dark:text-cyan-400/80">
            {title}
          </p>
          <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-cyan-400 dark:group-hover:from-cyan-300 dark:group-hover:to-pink-400 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
            {value}
          </h3>
        </div>

        {Icon && (
          <div className="p-3.5 rounded-2xl bg-gradient-to-tr from-indigo-500/10 to-cyan-500/10 dark:from-slate-800 dark:to-cyan-950/50 border border-indigo-500/20 dark:border-cyan-500/30 text-indigo-600 dark:text-cyan-300 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-sm">
            <Icon className="w-6 h-6" />
          </div>
        )}
      </div>

      {/* Bottom Section: Trend Badge & Comparison Text */}
      <div className="flex items-center gap-2 mt-5 relative z-10 pt-3 border-t border-slate-100 dark:border-slate-800/80">
        <span
          className={`inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1 rounded-xl border backdrop-blur-md transition-all duration-300 ${
            isIncrease
              ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-500/30'
              : 'bg-rose-500/10 text-rose-600 border-rose-500/20 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-500/30'
          }`}
        >
          {isIncrease ? (
            <TrendingUp className="w-3.5 h-3.5 stroke-[2.5]" />
          ) : (
            <TrendingDown className="w-3.5 h-3.5 stroke-[2.5]" />
          )}
          {isIncrease ? `+${change}` : `-${change}`}
        </span>

        <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
          vs last month
        </span>
      </div>
    </div>
  );
};

export default StatCard;