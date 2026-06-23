import React, { useState } from 'react';
import type { KDSOrder } from '../types';
import { Play, Check, Flame, Package, Compass, Tv, MapPin, Navigation } from 'lucide-react';

interface KDSProps {
  orders: KDSOrder[];
  setOrders: React.Dispatch<React.SetStateAction<KDSOrder[]>>;
}

export const KDS: React.FC<KDSProps> = ({ orders, setOrders }) => {
  const [activeCam, setActiveCam] = useState<'deig' | 'bbq' | 'pack'>('deig');
  const [showRiderMap, setShowRiderMap] = useState<string | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Received': return 'border-sky-500 bg-sky-500/10 text-sky-400';
      case 'Cooking': return 'border-luxury-orange bg-luxury-orange/10 text-luxury-orange';
      case 'Packing': return 'border-amber-400 bg-amber-400/10 text-amber-400';
      case 'Ready': return 'border-emerald-500 bg-emerald-500/10 text-emerald-400';
      default: return 'border-purple-500 bg-purple-500/10 text-purple-400';
    }
  };

  const advanceStatus = (orderId: string) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        let nextStatus: KDSOrder['status'] = o.status;
        let nextTimer = o.timer;
        if (o.status === 'Received') {
          nextStatus = 'Cooking';
          nextTimer = 15;
        } else if (o.status === 'Cooking') {
          nextStatus = 'Packing';
          nextTimer = 5;
        } else if (o.status === 'Packing') {
          nextStatus = 'Ready';
          nextTimer = 0;
        } else if (o.status === 'Ready') {
          nextStatus = 'Dispatched';
          nextTimer = 0;
        }
        return { ...o, status: nextStatus, timer: nextTimer };
      }
      return o;
    }));
  };

  // Video backgrounds for camera simulation
  const camFeeds = {
    deig: {
      title: 'Mughal Deig Cooking Area (Live)',
      url: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80',
      description: 'Slow cooking premium saffron basmati rice inside heavy copper deigs.'
    },
    bbq: {
      title: 'BBQ Char-Grill Tandoor (Live)',
      url: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=80',
      description: 'Sizzling Malai Boti, Seekh Kabab, and Tikka over premium organic coconut coals.'
    },
    pack: {
      title: 'Hygienic Packing Desk (Live)',
      url: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=800&auto=format&fit=crop&q=80',
      description: 'Hot clay tandoor naans packing in bio-degradable luxury boxes.'
    }
  };

  return (
    <div className="w-full space-y-8 pb-20 mt-4">
      {/* 2-Column layout: KDS on left, Live feeds & maps on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* KDS (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
            <div>
              <h3 className="font-serif font-bold text-xl text-white">Kitchen Display System (KDS)</h3>
              <p className="text-xs text-zinc-400">Live active orders and prep countdown queues</p>
            </div>
            <span className="text-[10px] bg-luxury-gold/10 border border-luxury-gold/30 px-3 py-1 rounded-full text-luxury-gold font-bold uppercase tracking-widest animate-pulse">
              ● Live Connection Estd
            </span>
          </div>

          <div className="space-y-4">
            {orders.map((o) => (
              <div 
                key={o.id}
                className="glass rounded-xl border border-zinc-800 p-5 flex flex-col justify-between gap-4 transition-all duration-300 hover:border-luxury-gold/30"
              >
                {/* Header detail */}
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Customer</span>
                    <h4 className="font-bold text-sm text-white">{o.customerName}</h4>
                    <span className="text-[10px] bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded text-zinc-400 font-mono mt-1 inline-block">
                      {o.id} ({o.deliveryType})
                    </span>
                  </div>

                  <div className="text-right">
                    <span className={`text-[10px] uppercase font-bold px-2.5 py-1 rounded-full border ${getStatusColor(o.status)}`}>
                      {o.status}
                    </span>
                    {o.timer > 0 ? (
                      <p className="text-[10px] text-luxury-orange font-bold mt-1.5 animate-pulse">
                        ⏱️ Est. {o.timer} mins remaining
                      </p>
                    ) : (
                      <p className="text-[10px] text-emerald-400 font-bold mt-1.5">
                        ✨ Ready to Serve
                      </p>
                    )}
                  </div>
                </div>

                {/* Items List */}
                <div className="bg-zinc-950/60 rounded-lg p-3 border border-zinc-900 space-y-1.5 text-xs text-zinc-300">
                  {o.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center">
                      <span className="font-semibold text-white">
                        {item.qty}x {item.name}
                      </span>
                      <span className="text-[10px] bg-luxury-gold/10 text-luxury-gold border border-luxury-gold/20 px-1.5 py-0.2 rounded font-bold">
                        {item.spice}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Actions bottom */}
                <div className="flex justify-between items-center border-t border-zinc-850 pt-3">
                  <div className="text-xs font-bold text-luxury-gold">
                    Invoice: Rs. {o.totalPrice.toLocaleString()}
                  </div>

                  <div className="flex gap-2">
                    {o.status === 'Dispatched' && (
                      <button
                        onClick={() => setShowRiderMap(o.id)}
                        className="px-3.5 py-1.5 rounded-lg border border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/25 text-purple-400 text-xs font-bold flex items-center gap-1.5 transition-all"
                      >
                        <Compass className="w-3.5 h-3.5" />
                        Track Rider
                      </button>
                    )}

                    {o.status !== 'Dispatched' && (
                      <button
                        onClick={() => advanceStatus(o.id)}
                        className="px-3.5 py-1.5 rounded-lg bg-luxury-gold hover:bg-luxury-goldDark text-luxury-black text-xs font-extrabold flex items-center gap-1.5 transition-all shadow-sm"
                      >
                        {o.status === 'Received' && <Play className="w-3.5 h-3.5" />}
                        {o.status === 'Cooking' && <Flame className="w-3.5 h-3.5" />}
                        {o.status === 'Packing' && <Package className="w-3.5 h-3.5" />}
                        {o.status === 'Ready' && <Check className="w-3.5 h-3.5" />}
                        <span>
                          {o.status === 'Received' && 'Start Cooking'}
                          {o.status === 'Cooking' && 'Finish Cooking'}
                          {o.status === 'Packing' && 'Mark Ready'}
                          {o.status === 'Ready' && 'Dispatch Delivery'}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Feeds & Rider Maps (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Live camera streams */}
          <div className="glass-premium rounded-2xl p-6 border border-luxury-gold/20 space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-zinc-850">
              <h3 className="font-serif font-bold text-lg text-white flex items-center gap-2">
                <Tv className="w-5 h-5 text-luxury-gold" />
                <span>Live Kitchen Stream</span>
              </h3>
              <span className="text-[10px] text-zinc-500">1080p • 60 FPS</span>
            </div>

            <div className="relative h-48 bg-zinc-950 rounded-xl overflow-hidden border border-zinc-850 group">
              <img 
                src={camFeeds[activeCam].url} 
                alt="kitchen feed"
                className="w-full h-full object-cover opacity-80"
              />
              
              {/* Scanline / Rec dot effects */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none"></div>
              <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/60 px-2.5 py-1 rounded-md text-[9px] text-rose-500 uppercase tracking-widest font-black">
                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-ping"></span>
                <span>REC LIVE</span>
              </div>
              
              <div className="absolute bottom-3 left-3 right-3">
                <h4 className="font-serif font-bold text-xs text-white">{camFeeds[activeCam].title}</h4>
                <p className="text-[10px] text-zinc-300 line-clamp-1 mt-0.5">{camFeeds[activeCam].description}</p>
              </div>
            </div>

            {/* Select camera buttons */}
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setActiveCam('deig')}
                className={`py-2 rounded-xl text-[10px] font-bold border transition-all uppercase ${
                  activeCam === 'deig' 
                    ? 'border-luxury-gold bg-luxury-gold/15 text-luxury-gold' 
                    : 'border-zinc-800 bg-zinc-900 text-zinc-400'
                }`}
              >
                🥘 Deig Area
              </button>
              <button
                onClick={() => setActiveCam('bbq')}
                className={`py-2 rounded-xl text-[10px] font-bold border transition-all uppercase ${
                  activeCam === 'bbq' 
                    ? 'border-luxury-gold bg-luxury-gold/15 text-luxury-gold' 
                    : 'border-zinc-800 bg-zinc-900 text-zinc-400'
                }`}
              >
                🍢 BBQ Grill
              </button>
              <button
                onClick={() => setActiveCam('pack')}
                className={`py-2 rounded-xl text-[10px] font-bold border transition-all uppercase ${
                  activeCam === 'pack' 
                    ? 'border-luxury-gold bg-luxury-gold/15 text-luxury-gold' 
                    : 'border-zinc-800 bg-zinc-900 text-zinc-400'
                }`}
              >
                📦 Packing Desk
              </button>
            </div>
          </div>

          {/* Rider GPS map mockup */}
          {showRiderMap && (
            <div className="glass-premium rounded-2xl p-6 border border-purple-500/30 space-y-4 animate-fadeIn">
              <div className="flex justify-between items-center border-b border-zinc-850 pb-2">
                <h4 className="font-serif font-bold text-sm text-purple-400 flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-purple-400" />
                  <span>Rider Live Location ({showRiderMap})</span>
                </h4>
                <button 
                  onClick={() => setShowRiderMap(null)}
                  className="text-xs text-zinc-500 hover:text-white"
                >
                  Close
                </button>
              </div>

              {/* Mock map container */}
              <div className="relative h-44 bg-zinc-950 rounded-xl overflow-hidden border border-zinc-850 flex items-center justify-center">
                {/* SVG mock map road lines */}
                <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 0 50 Q 150 120 300 50 T 600 50" fill="none" stroke="white" strokeWidth="4" />
                  <path d="M 120 0 L 120 300" fill="none" stroke="white" strokeWidth="4" />
                  <path d="M 280 0 L 200 300" fill="none" stroke="white" strokeWidth="4" />
                </svg>

                <div className="absolute top-10 left-10 flex flex-col items-center">
                  <MapPin className="w-5 h-5 text-luxury-gold" />
                  <span className="text-[8px] bg-black px-1.5 py-0.5 rounded text-white mt-1 border border-luxury-gold/40">Kitchen</span>
                </div>

                <div className="absolute bottom-16 right-20 flex flex-col items-center animate-bounce">
                  <Navigation className="w-5 h-5 text-purple-400 rotate-45" />
                  <span className="text-[8px] bg-black px-1.5 py-0.5 rounded text-white mt-1 border border-purple-400/40">Rider (Shahrukh)</span>
                </div>

                <div className="absolute top-24 right-10 flex flex-col items-center">
                  <MapPin className="w-5 h-5 text-emerald-400" />
                  <span className="text-[8px] bg-black px-1.5 py-0.5 rounded text-white mt-1 border border-emerald-400/40">Customer Home</span>
                </div>
              </div>

              <div className="text-xs space-y-1.5 text-zinc-300 bg-black/60 p-3 rounded-lg border border-zinc-900">
                <div className="flex justify-between">
                  <span>Rider Name:</span>
                  <span className="font-bold text-white">Shahrukh Qureshi</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Arrival (ETA):</span>
                  <span className="font-bold text-luxury-gold">14 minutes</span>
                </div>
                <div className="flex justify-between">
                  <span>Contact Number:</span>
                  <span className="font-bold text-white">+92-321-9876543</span>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
