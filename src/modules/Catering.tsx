import React, { useState } from 'react';
import { Calendar, Calculator, Gift, Check, Sparkles, AlertTriangle } from 'lucide-react';
import type { Table as TableType } from '../types';

interface CateringProps {
  tables: TableType[];
  setTables: React.Dispatch<React.SetStateAction<TableType[]>>;
}

export const Catering: React.FC<CateringProps> = ({ tables, setTables }) => {
  const [activeSubTab, setActiveSubTab] = useState<'calculator' | 'wedding' | 'booking'>('calculator');

  // Catering Calculator States
  const [eventType, setEventType] = useState('Wedding');
  const [guestCount, setGuestCount] = useState(150);
  const [selectedMenu, setSelectedMenu] = useState('shahi'); // shahi, standard, premium
  
  // Wedding Planner States
  const [weddingBudget, setWeddingBudget] = useState(500000); // PKR
  const [weddingGuests, setWeddingGuests] = useState(250);
  const [weddingStyle, setWeddingStyle] = useState('Traditional Gold');

  // Table Booking States
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [bookingDate, setBookingDate] = useState('2026-06-25');
  const [bookingTime, setBookingTime] = useState('20:00');
  const [bookingGuests, setBookingGuests] = useState(4);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Auto Calculations for Catering Calculator
  const getCateringOutputs = () => {
    // 1 Deig serves approx 40 people
    const deigsOfBiryani = Math.ceil(guestCount / 40);
    const raitaLiters = Math.ceil(guestCount * 0.1); // 100ml per guest
    const sweetDeigs = Math.ceil(guestCount / 50); // 1 sweet deig per 50 people
    const drinks = guestCount;
    const serversRequired = Math.ceil(guestCount / 20); // 1 server per 20 guests
    
    let basePricePerGuest = 1200;
    if (selectedMenu === 'premium') basePricePerGuest = 1800;
    if (selectedMenu === 'shahi') basePricePerGuest = 2800;

    const foodCost = guestCount * basePricePerGuest;
    const serviceCost = serversRequired * 3000; // Rs. 3000 per server
    const deliveryCost = 15000;
    const totalQuotation = foodCost + serviceCost + deliveryCost;

    return {
      deigsOfBiryani,
      raitaLiters,
      sweetDeigs,
      drinks,
      serversRequired,
      foodCost,
      serviceCost,
      deliveryCost,
      totalQuotation
    };
  };

  const calculatorResults = getCateringOutputs();

  // Wedding Planner Outputs
  const getWeddingPlan = () => {
    // Basic allocation of budget
    const foodAllocation = Math.round(weddingBudget * 0.55);
    const hallDecoration = Math.round(weddingBudget * 0.25);
    const photographyStage = Math.round(weddingBudget * 0.15);
    const bufferCash = Math.round(weddingBudget * 0.05);

    let menuSuggestion = 'Karachi Chicken Biryani + Chicken Tikka Boti + Kheer';
    if (weddingBudget > 800000) {
      menuSuggestion = 'Luxury Gold Nalli Mutton Biryani + Sizzling BBQ Platter + Zafrani Kheer';
    } else if (weddingBudget > 400000) {
      menuSuggestion = 'Shahi Beef Nalli Biryani + Chicken Karahi + Garlic Naan + Zafrani Kheer';
    }

    const recommendedDeigs = Math.ceil(weddingGuests / 40);

    return {
      foodAllocation,
      hallDecoration,
      photographyStage,
      bufferCash,
      menuSuggestion,
      recommendedDeigs
    };
  };

  const weddingResults = getWeddingPlan();

  const handleTableClick = (table: TableType) => {
    if (table.status === 'booked') return;
    
    // Toggle selection
    setTables(tables.map(t => {
      if (t.id === table.id) {
        return { ...t, status: t.status === 'selected' ? 'available' : 'selected' };
      }
      // deselect other tables for single booking representation
      return t.status === 'selected' ? { ...t, status: 'available' } : t;
    }));
    
    setSelectedTable(table.id === selectedTable ? null : table.id);
  };

  const handleBookTable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTable) return;

    // Confirm booking state update
    setTables(tables.map(t => 
      t.id === selectedTable ? { ...t, status: 'booked' } : t
    ));
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setSelectedTable(null);
    }, 4000);
  };

  return (
    <div className="w-full space-y-8 pb-20 mt-4">
      {/* Sub Tabs Selection */}
      <div className="flex justify-center border-b border-zinc-800 pb-1">
        <div className="flex gap-4">
          <button
            onClick={() => setActiveSubTab('calculator')}
            className={`pb-4 px-4 text-sm font-bold uppercase tracking-widest transition-all relative ${
              activeSubTab === 'calculator' ? 'text-luxury-gold' : 'text-zinc-500 hover:text-white'
            }`}
          >
            🧮 AI Catering Calculator
            {activeSubTab === 'calculator' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-luxury-gold shadow-gold-glow"></span>}
          </button>
          <button
            onClick={() => setActiveSubTab('wedding')}
            className={`pb-4 px-4 text-sm font-bold uppercase tracking-widest transition-all relative ${
              activeSubTab === 'wedding' ? 'text-luxury-gold' : 'text-zinc-500 hover:text-white'
            }`}
          >
            👰 AI Wedding Planner
            {activeSubTab === 'wedding' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-luxury-gold shadow-gold-glow"></span>}
          </button>
          <button
            onClick={() => setActiveSubTab('booking')}
            className={`pb-4 px-4 text-sm font-bold uppercase tracking-widest transition-all relative ${
              activeSubTab === 'booking' ? 'text-luxury-gold' : 'text-zinc-500 hover:text-white'
            }`}
          >
            🍽️ VIP Table Reservation
            {activeSubTab === 'booking' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-luxury-gold shadow-gold-glow"></span>}
          </button>
        </div>
      </div>

      {/* 1. CATERING CALCULATOR SUBTAB */}
      {activeSubTab === 'calculator' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Inputs */}
          <div className="lg:col-span-5 glass-premium rounded-2xl p-6 border border-luxury-gold/20 space-y-6">
            <h3 className="font-serif font-bold text-lg text-luxury-gold flex items-center gap-2">
              <Calculator className="w-5 h-5" />
              <span>Event Requirements</span>
            </h3>
            
            <div className="space-y-4">
              {/* Event Type */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wide">Event Ceremony Type:</label>
                <select 
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 text-sm px-3.5 py-2.5 rounded-xl text-white focus:outline-none"
                >
                  <option value="Wedding">Wedding (Shadi)</option>
                  <option value="Walima">Walima Reception</option>
                  <option value="Mehndi">Mehndi Celebration</option>
                  <option value="Corporate Event">Corporate Premium Event</option>
                  <option value="Religious Gathering">Religious Gathering (Milad/Niaz)</option>
                </select>
              </div>

              {/* Guests Count */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-zinc-400 uppercase tracking-wide">
                  <span>Guest Count:</span>
                  <span className="text-luxury-gold">{guestCount} Guests</span>
                </div>
                <input 
                  type="range" 
                  min="50" 
                  max="1500" 
                  step="50"
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full accent-luxury-gold bg-zinc-800 h-1.5 rounded"
                />
              </div>

              {/* Menu Package */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wide">Royal Menu Tier:</label>
                <div className="space-y-2.5">
                  <label className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${selectedMenu === 'standard' ? 'border-luxury-gold bg-luxury-gold/5' : 'border-zinc-800 bg-zinc-900/30'}`}>
                    <input 
                      type="radio" 
                      name="pkg" 
                      checked={selectedMenu === 'standard'} 
                      onChange={() => setSelectedMenu('standard')} 
                      className="mt-1 accent-luxury-gold" 
                    />
                    <div>
                      <div className="text-xs font-bold text-white uppercase">Standard Feast (Rs. 1,200/Guest)</div>
                      <p className="text-[10px] text-zinc-400 mt-0.5">Chicken Biryani, Raita, Salad, Soft Drinks</p>
                    </div>
                  </label>

                  <label className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${selectedMenu === 'premium' ? 'border-luxury-gold bg-luxury-gold/5' : 'border-zinc-800 bg-zinc-900/30'}`}>
                    <input 
                      type="radio" 
                      name="pkg" 
                      checked={selectedMenu === 'premium'} 
                      onChange={() => setSelectedMenu('premium')} 
                      className="mt-1 accent-luxury-gold" 
                    />
                    <div>
                      <div className="text-xs font-bold text-white uppercase">Imperial Feast (Rs. 1,800/Guest)</div>
                      <p className="text-[10px] text-zinc-400 mt-0.5">Special Beef Nalli Biryani, Tandoori BBQ, Zafrani Kheer, Drinks</p>
                    </div>
                  </label>

                  <label className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${selectedMenu === 'shahi' ? 'border-luxury-gold bg-luxury-gold/5' : 'border-zinc-800 bg-zinc-900/30'}`}>
                    <input 
                      type="radio" 
                      name="pkg" 
                      checked={selectedMenu === 'shahi'} 
                      onChange={() => setSelectedMenu('shahi')} 
                      className="mt-1 accent-luxury-gold" 
                    />
                    <div>
                      <div className="text-xs font-bold text-luxury-gold uppercase flex items-center gap-1">
                        Shahi Gold Banquet (Rs. 2,800/Guest) <Sparkles className="w-3 h-3 text-luxury-gold" />
                      </div>
                      <p className="text-[10px] text-zinc-400 mt-0.5">24K Gold Mutton Biryani, Royal BBQ Platter, Desi Ghee Karahi, Zafrani Kheer, Coolers</p>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* AI Outputs */}
          <div className="lg:col-span-7 glass-premium rounded-2xl p-6 border border-luxury-gold/20 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="font-serif font-bold text-lg text-luxury-gold flex items-center gap-2 pb-2 border-b border-zinc-850">
                <Sparkles className="w-5 h-5 text-luxury-gold animate-pulse" />
                <span>AI Feast Calculations</span>
              </h3>

              {/* Quantities Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <div className="bg-zinc-900 border border-zinc-800 p-3 rounded-xl">
                  <div className="text-[9px] uppercase font-bold text-zinc-500">Chicken/Mutton Deigs</div>
                  <div className="text-xl font-black text-luxury-gold mt-1">{calculatorResults.deigsOfBiryani} Deigs</div>
                  <div className="text-[9px] text-zinc-400 mt-0.5">Serving ~40 people each</div>
                </div>

                <div className="bg-zinc-900 border border-zinc-800 p-3 rounded-xl">
                  <div className="text-[9px] uppercase font-bold text-zinc-500">Sweet Kheer Deigs</div>
                  <div className="text-xl font-black text-luxury-gold mt-1">{calculatorResults.sweetDeigs} Deigs</div>
                  <div className="text-[9px] text-zinc-400 mt-0.5">Slow reduced milk</div>
                </div>

                <div className="bg-zinc-900 border border-zinc-800 p-3 rounded-xl">
                  <div className="text-[9px] uppercase font-bold text-zinc-500">Raita & Salad</div>
                  <div className="text-xl font-black text-white mt-1">{calculatorResults.raitaLiters} Liters</div>
                  <div className="text-[9px] text-zinc-400 mt-0.5">Chilled mint blends</div>
                </div>

                <div className="bg-zinc-900 border border-zinc-800 p-3 rounded-xl">
                  <div className="text-[9px] uppercase font-bold text-zinc-500">Royal Servers</div>
                  <div className="text-xl font-black text-white mt-1">{calculatorResults.serversRequired} Staff</div>
                  <div className="text-[9px] text-zinc-400 mt-0.5">Trained stewards</div>
                </div>
              </div>

              {/* Bill Details */}
              <div className="space-y-2 bg-black/60 border border-zinc-850 p-4 rounded-xl text-xs">
                <span className="font-bold text-zinc-400 uppercase tracking-widest text-[10px] block border-b border-zinc-850 pb-1.5 mb-2">Cost Invoice Breakdown:</span>
                <div className="flex justify-between text-zinc-300">
                  <span>Menu Food & Deigs ({guestCount} guests)</span>
                  <span>Rs. {calculatorResults.foodCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-zinc-300">
                  <span>Logistics, Chafing Dishes, Table Setup</span>
                  <span>Rs. {calculatorResults.deliveryCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-zinc-300">
                  <span>Royal Waiter & Tandoor Crew Service Fee</span>
                  <span>Rs. {calculatorResults.serviceCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-white font-extrabold text-sm border-t border-zinc-800 pt-2.5 mt-2">
                  <span className="text-luxury-gold flex items-center gap-1">Total Estimated Quote</span>
                  <span className="text-luxury-gold">Rs. {calculatorResults.totalQuotation.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <a 
                href={`https://wa.me/923001234567?text=Salaam!%20I%20want%20to%20book%20a%20catering%20for%20${guestCount}%20guests%20(${eventType}%20-%20${selectedMenu}%20Menu).`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full block py-3 rounded-xl bg-luxury-gold hover:bg-luxury-goldDark text-luxury-black font-extrabold text-xs uppercase tracking-widest text-center shadow-gold-glow"
              >
                Send Request via WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {/* 2. WEDDING PLANNER SUBTAB */}
      {activeSubTab === 'wedding' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Inputs */}
          <div className="lg:col-span-5 glass-premium rounded-2xl p-6 border border-luxury-gold/20 space-y-6">
            <h3 className="font-serif font-bold text-lg text-luxury-gold flex items-center gap-2">
              <Gift className="w-5 h-5" />
              <span>Wedding Configuration</span>
            </h3>

            <div className="space-y-5">
              {/* Budget slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-zinc-400 uppercase tracking-wide">
                  <span>Total Budget limit:</span>
                  <span className="text-luxury-gold">Rs. {weddingBudget.toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="200000" 
                  max="5000000" 
                  step="50000"
                  value={weddingBudget}
                  onChange={(e) => setWeddingBudget(Number(e.target.value))}
                  className="w-full accent-luxury-gold bg-zinc-800 h-1.5 rounded"
                />
              </div>

              {/* Guest Count */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-zinc-400 uppercase tracking-wide">
                  <span>Guests:</span>
                  <span className="text-luxury-gold">{weddingGuests} Guests</span>
                </div>
                <input 
                  type="range" 
                  min="50" 
                  max="1000" 
                  step="25"
                  value={weddingGuests}
                  onChange={(e) => setWeddingGuests(Number(e.target.value))}
                  className="w-full accent-luxury-gold bg-zinc-800 h-1.5 rounded"
                />
              </div>

              {/* Design Theme */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wide">Theme Aesthetic:</label>
                <select 
                  value={weddingStyle}
                  onChange={(e) => setWeddingStyle(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 text-sm px-3.5 py-2.5 rounded-xl text-white focus:outline-none"
                >
                  <option value="Traditional Gold">Traditional Mughal Gold</option>
                  <option value="Red Rose Luxury">Red Rose Luxury Palace</option>
                  <option value="Minimal Glassmorphism">Modern White Glassmorphism</option>
                  <option value="Pastel Floral Decor">Pastel Floral Decor</option>
                </select>
              </div>
            </div>
          </div>

          {/* AI Outputs */}
          <div className="lg:col-span-7 glass-premium rounded-2xl p-6 border border-luxury-gold/20 space-y-6">
            <h3 className="font-serif font-bold text-lg text-luxury-gold flex items-center gap-2 pb-2 border-b border-zinc-850">
              <Sparkles className="w-5 h-5 text-luxury-gold animate-pulse" />
              <span>AI Wedding Plan Report</span>
            </h3>

            {weddingBudget / weddingGuests < 1200 ? (
              <div className="p-4 bg-amber-950/20 border border-amber-800/30 rounded-xl text-amber-300 flex gap-2 text-xs">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <p>
                  <strong>Budget warning:</strong> The budget allocation per guest is currently very tight (Rs. {Math.round(weddingBudget / weddingGuests)} per head). We suggest reducing guest counts or increasing budget for a premium experience.
                </p>
              </div>
            ) : null}

            {/* Recommendations Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-2">
                <span className="font-bold text-zinc-400 uppercase tracking-wider block">Recommended Menu Selection</span>
                <p className="text-white font-bold text-sm leading-relaxed">{weddingResults.menuSuggestion}</p>
                <p className="text-[10px] text-zinc-400">Total {weddingResults.recommendedDeigs} Deigs of Biryani will be prepared live.</p>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-2">
                <span className="font-bold text-zinc-400 uppercase tracking-wider block">Aesthetic Setup Recommendations</span>
                <p className="text-white font-bold text-sm leading-relaxed">{weddingStyle} Theme</p>
                <p className="text-[10px] text-zinc-400">Includes glass podium stage, golden cutlery, and royal chair arrangements.</p>
              </div>
            </div>

            {/* Financial allocation chart mimic */}
            <div className="space-y-3">
              <span className="font-bold text-zinc-400 uppercase tracking-widest text-[10px] block">AI Budget Allocation Plan:</span>
              <div className="space-y-2.5 text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Royal Catering (55%)</span>
                    <span className="text-luxury-gold font-bold">Rs. {weddingResults.foodAllocation.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden">
                    <div className="bg-luxury-gold h-full rounded-full" style={{ width: '55%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span>Stage, Decor & Floral Setup (25%)</span>
                    <span className="text-white font-bold">Rs. {weddingResults.hallDecoration.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden">
                    <div className="bg-white h-full rounded-full" style={{ width: '25%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span>Photography & Premium Stage Lighting (15%)</span>
                    <span className="text-zinc-400 font-bold">Rs. {weddingResults.photographyStage.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden">
                    <div className="bg-zinc-500 h-full rounded-full" style={{ width: '15%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. TABLE BOOKING SUBTAB */}
      {activeSubTab === 'booking' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Reservation inputs */}
          <div className="lg:col-span-5 glass-premium rounded-2xl p-6 border border-luxury-gold/20 space-y-6">
            <h3 className="font-serif font-bold text-lg text-luxury-gold flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>Desk Reservation Details</span>
            </h3>

            <form onSubmit={handleBookTable} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="text-zinc-400 font-bold uppercase tracking-wider">Reservation Date:</label>
                <input 
                  type="date"
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 text-sm px-3.5 py-2.5 rounded-xl text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-zinc-400 font-bold uppercase tracking-wider">Dining Time Slot:</label>
                <input 
                  type="time"
                  value={bookingTime}
                  onChange={(e) => setBookingTime(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 text-sm px-3.5 py-2.5 rounded-xl text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-zinc-400 font-bold uppercase tracking-wider">Number of Diners:</label>
                <input 
                  type="number"
                  min="1"
                  max="12"
                  value={bookingGuests}
                  onChange={(e) => setBookingGuests(Number(e.target.value))}
                  className="w-full bg-zinc-900 border border-zinc-800 text-sm px-3.5 py-2.5 rounded-xl text-white focus:outline-none"
                />
              </div>

              {bookingSuccess && (
                <div className="p-3 bg-emerald-950/20 border border-emerald-800/30 rounded-xl text-emerald-350 flex items-center gap-2 text-xs">
                  <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>Success! Your VIP table is locked. Confirmation SMS dispatched.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={!selectedTable}
                className={`w-full py-3 rounded-xl text-xs font-extrabold uppercase tracking-widest transition-all ${
                  selectedTable 
                    ? 'bg-luxury-gold hover:bg-luxury-goldDark text-luxury-black shadow-gold-glow' 
                    : 'bg-zinc-850 text-zinc-500 border border-zinc-800/50 cursor-not-allowed'
                }`}
              >
                Confirm Table Reservation
              </button>
            </form>
          </div>

          {/* Interactive Layout Map */}
          <div className="lg:col-span-7 glass-premium rounded-2xl p-6 border border-luxury-gold/20 space-y-4">
            <div>
              <h3 className="font-serif font-bold text-lg text-white">Interactive Floor Map</h3>
              <p className="text-zinc-400 text-xs mt-0.5">Click an available (gold-rimmed) table below to lock your selection.</p>
            </div>

            {/* Table Indicators */}
            <div className="flex gap-4 text-[10px] uppercase font-bold text-zinc-400">
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-zinc-900 border border-luxury-gold/45 block"></span>
                <span>Available</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-luxury-gold text-luxury-black font-extrabold block border border-luxury-gold"></span>
                <span>Your Choice</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-zinc-900/40 border border-zinc-800/80 block text-zinc-600"></span>
                <span>Reserved</span>
              </div>
            </div>

            {/* Simulated floor layout */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
              {tables.map((table) => {
                const isSelected = table.status === 'selected';
                const isBooked = table.status === 'booked';
                
                return (
                  <button
                    key={table.id}
                    onClick={() => handleTableClick(table)}
                    disabled={isBooked}
                    className={`h-24 rounded-2xl flex flex-col items-center justify-center p-3 border transition-all ${
                      isBooked 
                        ? 'bg-zinc-900/30 border-zinc-850 text-zinc-650 cursor-not-allowed opacity-50' 
                        : isSelected
                          ? 'bg-luxury-gold border-luxury-gold text-luxury-black shadow-gold-glow scale-105' 
                          : 'bg-zinc-900/60 border-luxury-gold/20 hover:border-luxury-gold text-white hover:bg-luxury-gold/5'
                    }`}
                  >
                    <span className="font-serif text-xs font-bold">{table.name}</span>
                    <span className={`text-[10px] mt-1 font-semibold ${isBooked ? 'text-zinc-600' : isSelected ? 'text-luxury-black' : 'text-zinc-400'}`}>
                      {table.capacity} Diners
                    </span>
                    <span className={`text-[9px] uppercase font-extrabold tracking-wider mt-1.5 px-2 py-0.5 rounded ${
                      isBooked ? 'bg-zinc-800 text-zinc-550' : isSelected ? 'bg-black/20 text-luxury-black' : 'bg-luxury-gold/10 text-luxury-gold'
                    }`}>
                      {isBooked ? 'Booked' : isSelected ? 'Selected' : 'Dine Here'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
