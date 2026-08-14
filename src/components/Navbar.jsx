import React from 'react';
import { LogOut, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { darkMode } = useTheme();
  const { user, logout } = useAuth();

  return (
    <header className="h-20 px-6 flex items-center justify-between sticky top-0 z-50 transition-all duration-300 bg-white/80 border-b border-slate-200/80 dark:bg-slate-900/80 dark:border-cyan-500/20 backdrop-blur-md">
      
      {/* 1. Left: Brand Identity */}
      <div className="flex items-center gap-3">
        <div className="relative flex items-center justify-center">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-violet-500 to-cyan-400 p-[2px] animate-pulse">
            <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-cyan-400 animate-spin-slow" />
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-xl font-black tracking-wider bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-600 dark:from-cyan-400 dark:via-purple-400 dark:to-pink-500 bg-clip-text text-transparent">
            ADMIN<span className="text-slate-800 dark:text-white font-light">VIEW</span>
          </h2>
          <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400 dark:text-cyan-400/70 block -mt-1">
            Enterprise Engine
          </span>
        </div>
      </div>

      {/* 2. Right: User Account Details & Actions */}
      <div className="flex items-center gap-4">
        {user && (
          <div className="flex items-center gap-3">
            
            {/* User Avatar */}
            <div className="relative group cursor-pointer">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-500 dark:from-cyan-400 dark:to-pink-500 p-[2px] transition-all duration-300 group-hover:scale-105">
                <div className="w-full h-full bg-white dark:bg-slate-900 rounded-[14px] flex items-center justify-center font-bold text-sm text-indigo-600 dark:text-cyan-300">
                  {user.name ? user.name.split(' ').map(n => n[0]).join('') : 'A'}
                </div>
              </div>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900"></span>
            </div>

            {/* User Meta */}
            <div className="hidden sm:block">
              <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                {user.name}
              </p>
              <p className="text-[10px] font-medium text-slate-500 dark:text-cyan-400/70 truncate max-w-[120px]">
                {user.email}
              </p>
            </div>

            {/* Sign Out Button */}
            <button
              onClick={logout}
              className="relative group overflow-hidden flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-rose-500/10 text-rose-600 dark:text-pink-400 hover:text-white dark:hover:text-white border border-rose-500/20 transition-all duration-300 hover:scale-105 active:scale-95 ml-2"
              title="Sign Out"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-rose-500 to-pink-600 transition-all duration-300 transform -translate-x-full group-hover:translate-x-0"></span>
              <LogOut className="w-4 h-4 relative z-10 group-hover:-translate-x-0.5 group-hover:rotate-12 transition-transform duration-300" />
              <span className="text-xs font-bold relative z-10 hidden lg:inline">Sign Out</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;