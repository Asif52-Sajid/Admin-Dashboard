import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  ShoppingBag, 
  ShoppingCart, 
  BarChart3, 
  Settings, 
  Sparkles, 
  X 
} from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
  { id: 'products', label: 'Products', icon: ShoppingBag },
  { id: 'orders', label: 'Orders', icon: ShoppingCart },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const Sidebar = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => {
  const handleTabClick = (id) => {
    setActiveTab(id);
    if (setIsOpen) setIsOpen(false); // Close drawer automatically after tapping an item
  };

  return (
    <>
      {/* 1. Mobile Backdrop Overlay (Positioned BELOW Navbar) */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed top-20 inset-x-0 bottom-0 bg-slate-950/60 backdrop-blur-sm z-30 md:hidden transition-opacity duration-300"
          aria-hidden="true"
        />
      )}

      {/* 2. Responsive Sidebar Drawer (Sits underneath Navbar on Mobile: top-20, z-40) */}
      <aside
        className={`fixed md:static top-20 md:top-0 left-0 z-40 h-[calc(100vh-5rem)] md:h-full w-64 bg-white/95 dark:bg-slate-900/95 border-r border-slate-200/80 dark:border-cyan-500/20 p-5 flex flex-col justify-between backdrop-blur-xl shadow-2xl md:shadow-none transition-transform duration-300 ease-in-out overflow-y-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="space-y-6">
          {/* Header visible ONLY inside mobile drawer view */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-200/80 dark:border-cyan-500/20 md:hidden">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-400 p-[1.5px]">
                <div className="w-full h-full bg-slate-900 rounded-[10.5px] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                </div>
              </div>
              <span className="font-black text-sm tracking-wider bg-gradient-to-r from-indigo-600 to-cyan-400 bg-clip-text text-transparent uppercase">
                Navigation
              </span>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-cyan-400 hover:scale-105 active:scale-95 transition-all"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className={`relative group w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl font-bold text-xs transition-all duration-300 overflow-hidden ${
                    isActive
                      ? 'text-white shadow-lg shadow-indigo-500/25 dark:shadow-cyan-500/10 scale-[1.02]'
                      : 'text-slate-600 dark:text-cyan-400/70 hover:text-slate-900 dark:hover:text-cyan-200 hover:translate-x-1.5 hover:bg-slate-100/70 dark:hover:bg-slate-800/50'
                  }`}
                >
                  {/* Glowing Active Background */}
                  {isActive && (
                    <span className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 dark:from-cyan-500 dark:via-indigo-600 dark:to-pink-500" />
                  )}

                  {/* Active Indicator Bar */}
                  {isActive && (
                    <span className="absolute left-0 top-2.5 bottom-2.5 w-1 bg-white rounded-r-full" />
                  )}

                  {/* Animated Icon */}
                  <Icon
                    className={`w-5 h-5 relative z-10 transition-transform duration-300 ${
                      isActive
                        ? 'scale-110 rotate-3 text-white'
                        : 'group-hover:scale-110 group-hover:-rotate-6'
                    }`}
                  />

                  {/* Label */}
                  <span className="relative z-10 tracking-wider uppercase text-[11px]">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;