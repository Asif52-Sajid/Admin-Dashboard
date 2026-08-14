import React, { useState } from 'react';
import { 
  Save, RefreshCw, User, Bell, Settings as SettingsIcon, 
  Mail, CheckCircle2, Moon, Sun, AlertTriangle, Shield, Sparkles 
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Settings = () => {
  const { darkMode, toggleTheme } = useTheme();
  const [profile, setProfile] = useState({
    name: 'Admin User',
    email: 'admin@apex.io',
    notifications: true,
    autoSave: true
  });
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleClearStorage = () => {
    if (window.confirm('This will reset all local storage data back to defaults. Continue?')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6 max-w-4xl font-sans">
      
      {/* Header section */}
      <div className="pb-2 border-b border-slate-200/80 dark:border-cyan-500/20">
        <div className="flex items-center gap-2">
          <SettingsIcon className="w-6 h-6 text-indigo-600 dark:text-cyan-400" />
          <h1 className="text-2xl font-black tracking-wider uppercase bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-600 dark:from-cyan-400 dark:via-purple-400 dark:to-pink-500 bg-clip-text text-transparent">
            System Settings
          </h1>
        </div>
        <p className="text-xs font-semibold text-slate-500 dark:text-cyan-400/70 mt-1">
          Configure system parameters, user profile specs, and interface preferences.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Profile Card */}
        <div className="relative overflow-hidden bg-white dark:bg-slate-900/80 backdrop-blur-md rounded-3xl border border-slate-200/80 dark:border-cyan-500/20 p-6 shadow-xl space-y-5">
          
          {/* Ambient Background Glow */}
          <div className="absolute -top-16 -right-16 w-36 h-36 bg-indigo-500/10 dark:bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-indigo-50 dark:bg-cyan-500/10 border border-indigo-100 dark:border-cyan-500/30 text-indigo-600 dark:text-cyan-400">
                <User className="w-4 h-4" />
              </div>
              <h3 className="text-xs font-black tracking-widest uppercase text-slate-800 dark:text-slate-100">
                Administrator Profile
              </h3>
            </div>
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-cyan-400 border border-indigo-500/20">
              Verified
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Display Name Input */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-black tracking-widest text-slate-600 dark:text-cyan-400 uppercase">
                Display Name
              </label>
              <div className="relative group">
                <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 dark:group-focus-within:text-cyan-400 transition-colors" />
                <input
                  type="text"
                  required
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-indigo-500 dark:focus:border-cyan-500 focus:ring-1 focus:ring-indigo-500 dark:focus:ring-cyan-500 transition-all font-sans"
                />
              </div>
            </div>

            {/* Email Address Input */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-black tracking-widest text-slate-600 dark:text-cyan-400 uppercase">
                Email Address
              </label>
              <div className="relative group">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 dark:group-focus-within:text-cyan-400 transition-colors" />
                <input
                  type="email"
                  required
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-indigo-500 dark:focus:border-cyan-500 focus:ring-1 focus:ring-indigo-500 dark:focus:ring-cyan-500 transition-all font-mono"
                />
              </div>
            </div>

          </div>
        </div>

        {/* System Preferences Card */}
        <div className="relative overflow-hidden bg-white dark:bg-slate-900/80 backdrop-blur-md rounded-3xl border border-slate-200/80 dark:border-cyan-500/20 p-6 shadow-xl space-y-5">
          
          {/* Ambient Background Glow */}
          <div className="absolute -bottom-16 -left-16 w-36 h-36 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-cyan-500/10 border border-indigo-100 dark:border-cyan-500/30 text-indigo-600 dark:text-cyan-400">
              <Bell className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-black tracking-widest uppercase text-slate-800 dark:text-slate-100">
              System & Interface Controls
            </h3>
          </div>

          <div className="space-y-4">
            
            {/* Dark Mode Toggle */}
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-amber-400">
                  {darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                </div>
                <div>
                  <p className="font-bold text-xs text-slate-800 dark:text-slate-100">Theme Display Mode</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Switch between high-contrast light and dark neon modes.</p>
                </div>
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                className={`relative inline-flex h-7 w-12 items-center rounded-full p-1 transition-colors duration-300 focus:outline-none ${
                  darkMode ? 'bg-cyan-500/30 border border-cyan-500/50' : 'bg-slate-200 border border-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 rounded-full shadow-md transition-transform duration-300 transform ${
                    darkMode ? 'translate-x-5 bg-cyan-400 shadow-cyan-500/50' : 'translate-x-0 bg-white'
                  }`}
                />
              </button>
            </div>

            {/* Email Notifications Toggle */}
            <div className="flex items-center justify-between py-2 border-t border-slate-100 dark:border-slate-800/80">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-cyan-400">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-xs text-slate-800 dark:text-slate-100">Automated Email Digests</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Receive weekly order reports and status telemetry.</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setProfile({ ...profile, notifications: !profile.notifications })}
                className={`relative inline-flex h-7 w-12 items-center rounded-full p-1 transition-colors duration-300 focus:outline-none ${
                  profile.notifications ? 'bg-emerald-500/30 border border-emerald-500/50' : 'bg-slate-200 border border-slate-300 dark:bg-slate-800 dark:border-slate-700'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 rounded-full shadow-md transition-transform duration-300 transform ${
                    profile.notifications ? 'translate-x-5 bg-emerald-400 shadow-emerald-500/50' : 'translate-x-0 bg-white'
                  }`}
                />
              </button>
            </div>

          </div>
        </div>

        {/* Actions Bar */}
        <div className="flex items-center justify-between pt-2">
          
          {/* Reset Seed Button */}
          <button
            type="button"
            onClick={handleClearStorage}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl text-xs font-bold text-rose-500 dark:text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/30 transition-all duration-200 active:scale-95"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset Seed Data
          </button>

          {/* Submit Button & Saved Indicator */}
          <div className="flex items-center gap-3">
            {saved && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-extrabold uppercase tracking-wider animate-in fade-in duration-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Updated
              </span>
            )}

            <button
              type="submit"
              className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-black text-xs uppercase tracking-wider px-5 py-3 rounded-2xl shadow-lg shadow-cyan-500/20 active:scale-95 transition-all duration-200"
            >
              <Save className="w-4 h-4 stroke-[2.5]" />
              Save Settings
            </button>
          </div>

        </div>

      </form>
    </div>
  );
};

export default Settings;