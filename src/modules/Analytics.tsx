import React, { useState } from 'react';
import type { InventoryItem } from '../types';
import { TrendingUp, DollarSign, Users, Award, AlertTriangle, ArrowUpRight, BarChart2, RefreshCw } from 'lucide-react';

interface AnalyticsProps {
  inventory: InventoryItem[];
  setInventory: React.Dispatch<React.SetStateAction<InventoryItem[]>>;
}

export const Analytics: React.FC<AnalyticsProps> = ({ inventory, setInventory }) => {
  const [timeRange, setTimeRange] = useState<'daily' | 'weekly' | 'monthly'>('weekly');
  const [refreshedTime] = useState(new Date().toLocaleTimeString());

  const handleRestock = (id: string) => {
    setInventory(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, stock: item.stock + 100 };
      }
      return item;
    }));
  };

  const getRevenue = () => {
    if (timeRange === 'daily') return 'Rs. 248,500';
    if (timeRange === 'weekly') return 'Rs. 1,845,900';
    return 'Rs. 7,490,000';
  };

  const getOrdersCount = () => {
    if (timeRange === 'daily') return '245 Orders';
    if (timeRange === 'weekly') return '1,890 Orders';
    return '7,650 Orders';
  };

  return (
    <div className="w-full space-y-8 pb-20 mt-4">
      {/* Header filter */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h3 className="font-serif font-bold text-xl text-white">Business Analytics & Inventory</h3>
          <p className="text-xs text-zinc-400">Real-time revenue metrics, menu stats, and supply logistics</p>
        </div>

        <div className="flex gap-2 text-xs">
          <button 
            onClick={() => setTimeRange('daily')}
            className={`px-3 py-1.5 rounded-lg border transition-all ${
              timeRange === 'daily' ? 'border-luxury-gold bg-luxury-gold/15 text-luxury-gold' : 'border-zinc-800 bg-zinc-900 text-zinc-400'
            }`}
          >
            Today
          </button>
          <button 
            onClick={() => setTimeRange('weekly')}
            className={`px-3 py-1.5 rounded-lg border transition-all ${
              timeRange === 'weekly' ? 'border-luxury-gold bg-luxury-gold/15 text-luxury-gold' : 'border-zinc-800 bg-zinc-900 text-zinc-400'
            }`}
          >
            This Week
          </button>
          <button 
            onClick={() => setTimeRange('monthly')}
            className={`px-3 py-1.5 rounded-lg border transition-all ${
              timeRange === 'monthly' ? 'border-luxury-gold bg-luxury-gold/15 text-luxury-gold' : 'border-zinc-800 bg-zinc-900 text-zinc-400'
            }`}
          >
            This Month
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass rounded-xl p-5 border border-luxury-gold/15 space-y-2">
          <div className="flex justify-between items-center text-zinc-500 text-xs font-bold uppercase tracking-wider">
            <span>Gross Revenue</span>
            <DollarSign className="w-4 h-4 text-luxury-gold" />
          </div>
          <div className="text-2xl font-black text-luxury-gold">{getRevenue()}</div>
          <p className="text-[10px] text-emerald-400 flex items-center gap-0.5">
            <ArrowUpRight className="w-3.5 h-3.5" /> +14.2% from last cycle
          </p>
        </div>

        <div className="glass rounded-xl p-5 border border-luxury-gold/15 space-y-2">
          <div className="flex justify-between items-center text-zinc-500 text-xs font-bold uppercase tracking-wider">
            <span>Total Orders placed</span>
            <TrendingUp className="w-4 h-4 text-luxury-gold" />
          </div>
          <div className="text-2xl font-black text-white">{getOrdersCount()}</div>
          <p className="text-[10px] text-emerald-400 flex items-center gap-0.5">
            <ArrowUpRight className="w-3.5 h-3.5" /> +8.5% new registrations
          </p>
        </div>

        <div className="glass rounded-xl p-5 border border-luxury-gold/15 space-y-2">
          <div className="flex justify-between items-center text-zinc-500 text-xs font-bold uppercase tracking-wider">
            <span>Customer Retention</span>
            <Users className="w-4 h-4 text-luxury-gold" />
          </div>
          <div className="text-2xl font-black text-white">76.8%</div>
          <p className="text-[10px] text-zinc-400">Average 3 visits per month</p>
        </div>

        <div className="glass rounded-xl p-5 border border-luxury-gold/15 space-y-2">
          <div className="flex justify-between items-center text-zinc-500 text-xs font-bold uppercase tracking-wider">
            <span>Brand Value (SaaS Scale)</span>
            <Award className="w-4 h-4 text-luxury-gold" />
          </div>
          <div className="text-2xl font-black text-luxury-gold">9.8 / 10</div>
          <p className="text-[10px] text-zinc-400">Top-rated franchise score</p>
        </div>
      </div>

      {/* Visual Analytics charts & Inventory log */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Charts Mock (7 Cols) */}
        <div className="lg:col-span-7 glass-premium rounded-2xl p-6 border border-luxury-gold/20 space-y-6">
          <div className="flex justify-between items-center border-b border-zinc-850 pb-3">
            <h4 className="font-serif font-bold text-base text-white flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-luxury-gold" />
              <span>Royal Revenue Trend</span>
            </h4>
            <div className="flex items-center gap-1 text-[10px] text-zinc-500">
              <RefreshCw className="w-3 h-3" /> Updated at {refreshedTime}
            </div>
          </div>

          {/* Simple bar charts overlay using pure Tailwind CSS */}
          <div className="space-y-4 pt-4">
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span>Karachi Biryani Specialties (Biryani / Deigs)</span>
                <span className="font-bold text-luxury-gold">65% of sales</span>
              </div>
              <div className="w-full bg-zinc-900 h-3.5 rounded-full overflow-hidden border border-zinc-800">
                <div className="bg-gradient-to-r from-luxury-gold to-luxury-goldDark h-full rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span>Imperial BBQ Sizzlers Platter</span>
                <span className="font-bold text-white">20% of sales</span>
              </div>
              <div className="w-full bg-zinc-900 h-3.5 rounded-full overflow-hidden border border-zinc-800">
                <div className="bg-white h-full rounded-full" style={{ width: '20%' }}></div>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span>Desi Karahi Woks</span>
                <span className="font-bold text-zinc-400">10% of sales</span>
              </div>
              <div className="w-full bg-zinc-900 h-3.5 rounded-full overflow-hidden border border-zinc-800">
                <div className="bg-zinc-500 h-full rounded-full" style={{ width: '10%' }}></div>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span>Royal Shahi Desserts & Coolers</span>
                <span className="font-bold text-zinc-600">5% of sales</span>
              </div>
              <div className="w-full bg-zinc-900 h-3.5 rounded-full overflow-hidden border border-zinc-800">
                <div className="bg-zinc-700 h-full rounded-full" style={{ width: '5%' }}></div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-zinc-900/50 border border-zinc-850 rounded-xl text-xs space-y-1.5 text-zinc-300">
            <span className="font-bold uppercase tracking-wider text-[10px] text-luxury-gold block">AI Demand Forecasting:</span>
            <p>
              Expected demand for **Mutton Nalli Biryani** is forecasted to spike by **35%** this coming weekend due to local wedding bookings. Auto purchase recommendations have been adjusted to preemptively supply saffron and Prime Mutton.
            </p>
          </div>
        </div>

        {/* Inventory System (5 Cols) */}
        <div className="lg:col-span-5 glass-premium rounded-2xl p-6 border border-luxury-gold/20 space-y-6">
          <div className="border-b border-zinc-850 pb-3">
            <h4 className="font-serif font-bold text-base text-white">Stock Control Ledger</h4>
            <p className="text-[10px] text-zinc-400 mt-0.5">Real-time weights & auto-replenish controls</p>
          </div>

          <div className="space-y-3.5">
            {inventory.map((item) => {
              const isLow = item.stock <= item.threshold;
              return (
                <div 
                  key={item.id}
                  className="flex justify-between items-center p-3 rounded-xl bg-zinc-900/40 border border-zinc-850"
                >
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      {item.name}
                      {isLow && (
                        <span title="Stock Low">
                          <AlertTriangle className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
                        </span>
                      )}
                    </span>
                    <span className="text-[10px] text-zinc-500 font-mono">
                      Stock: {item.stock} {item.unit} / Threshold: {item.threshold} {item.unit}
                    </span>
                  </div>

                  <div>
                    {isLow ? (
                      <button
                        onClick={() => handleRestock(item.id)}
                        className="px-2.5 py-1 rounded bg-rose-500/10 hover:bg-rose-500/25 border border-rose-500/30 text-rose-400 text-[10px] font-bold uppercase transition-all"
                      >
                        Restock
                      </button>
                    ) : (
                      <button
                        onClick={() => handleRestock(item.id)}
                        className="px-2.5 py-1 rounded bg-zinc-850 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 text-[10px] font-bold uppercase transition-all"
                      >
                        Add Stock
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
