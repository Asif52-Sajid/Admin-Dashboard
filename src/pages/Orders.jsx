import React, { useState, useEffect, useRef } from 'react';
import DataTable from '../components/DataTable';
import { initialOrders } from '../data/orders';
import { getStorageData, setStorageData } from '../utils/storage';
import { ShoppingBag, ChevronDown, CheckCircle2, Truck, Clock, XCircle, Sparkles } from 'lucide-react';

// Status Config & Custom Styled Selector Component
const STATUS_CONFIG = {
  Delivered: {
    label: 'Delivered',
    icon: CheckCircle2,
    badgeStyle: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-emerald-500/10',
    dot: 'bg-emerald-400'
  },
  Shipped: {
    label: 'Shipped',
    icon: Truck,
    badgeStyle: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30 shadow-cyan-500/10',
    dot: 'bg-cyan-400'
  },
  Processing: {
    label: 'Processing',
    icon: Clock,
    badgeStyle: 'bg-amber-500/10 text-amber-400 border-amber-500/30 shadow-amber-500/10',
    dot: 'bg-amber-400'
  },
  Cancelled: {
    label: 'Cancelled',
    icon: XCircle,
    badgeStyle: 'bg-rose-500/10 text-rose-400 border-rose-500/30 shadow-rose-500/10',
    dot: 'bg-rose-400'
  }
};

const CustomStatusBadge = ({ currentStatus, onStatusChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const activeConfig = STATUS_CONFIG[currentStatus] || STATUS_CONFIG.Processing;
  const ActiveIcon = activeConfig.icon;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-black tracking-wide uppercase transition-all duration-300 shadow-sm hover:scale-105 active:scale-95 cursor-pointer ${activeConfig.badgeStyle}`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${activeConfig.dot} animate-pulse`} />
        <ActiveIcon className="w-3.5 h-3.5" />
        <span>{activeConfig.label}</span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Cyber Dropdown Options */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-40 bg-slate-900/95 border border-cyan-500/30 rounded-2xl shadow-2xl backdrop-blur-xl z-50 p-1.5 space-y-1 animate-in fade-in zoom-in-95 duration-150">
          {Object.entries(STATUS_CONFIG).map(([statusKey, config]) => {
            const ItemIcon = config.icon;
            const isSelected = statusKey === currentStatus;

            return (
              <button
                key={statusKey}
                type="button"
                onClick={() => {
                  onStatusChange(statusKey);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                  isSelected
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <ItemIcon className={`w-3.5 h-3.5 ${isSelected ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span>{config.label}</span>
                </div>
                {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

const Orders = () => {
  const [orders, setOrders] = useState(() => getStorageData('orders', initialOrders));

  useEffect(() => {
    setStorageData('orders', orders);
  }, [orders]);

  const handleStatusChange = (orderId, newStatus) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const columns = [
    {
      header: 'Order ID',
      key: 'id',
      sortable: true,
      render: (value) => (
        <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-cyan-300 border border-indigo-500/20 dark:border-cyan-500/30">
          {value}
        </span>
      )
    },
    {
      header: 'Customer',
      key: 'customer',
      sortable: true,
      render: (value) => (
        <span className="font-bold text-slate-800 dark:text-slate-200 text-xs">
          {value}
        </span>
      )
    },
    {
      header: 'Order Total',
      key: 'total',
      sortable: true,
      render: (value) => (
        <span className="font-mono font-black text-slate-900 dark:text-emerald-400 text-xs">
          ${Number(value).toFixed(2)}
        </span>
      )
    },
    {
      header: 'Date',
      key: 'date',
      sortable: true,
      render: (value) => (
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {value}
        </span>
      )
    },
    {
      header: 'Status',
      key: 'status',
      sortable: true,
      render: (value, row) => (
        <CustomStatusBadge
          currentStatus={value}
          onStatusChange={(newStatus) => handleStatusChange(row.id, newStatus)}
        />
      )
    }
  ];

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-cyan-500/20">
        <div>
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-indigo-600 dark:text-cyan-400" />
            <h1 className="text-2xl font-black tracking-wider uppercase bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-600 dark:from-cyan-400 dark:via-purple-400 dark:to-pink-500 bg-clip-text text-transparent">
              Order Telemetry
            </h1>
          </div>
          <p className="text-xs font-semibold text-slate-500 dark:text-cyan-400/70 mt-1">
            Track and manage incoming customer purchases in real-time.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-indigo-50 dark:bg-slate-800/80 border border-indigo-500/20 dark:border-cyan-500/30 self-start sm:self-center">
          <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="text-xs font-bold text-slate-800 dark:text-cyan-200 uppercase tracking-wider">
            Total Orders: {orders.length}
          </span>
        </div>
      </div>

      {/* Main Data Table View */}
      <DataTable 
        columns={columns} 
        data={orders} 
        searchPlaceholder="Search orders by customer or ID..." 
      />
    </div>
  );
};

export default Orders;