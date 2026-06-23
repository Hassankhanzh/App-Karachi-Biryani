import React, { useState } from 'react';
import { Home } from './modules/Home';
import { Menu } from './modules/Menu';
import { Catering } from './modules/Catering';
import { KDS } from './modules/KDS';
import { Analytics } from './modules/Analytics';
import { SaaSAdmin } from './modules/SaaSAdmin';
import { AIChatbot } from './components/AIChatbot';
import { WhatsAppButton } from './components/WhatsAppButton';
import { VoiceOrdering } from './components/VoiceOrdering';

import { mockProducts, initialOrders, initialTables, initialInventory } from './mockData';
import type { CartItem, KDSOrder, Table, InventoryItem, BrandConfig } from './types';
import { QrCode, Award, Star } from 'lucide-react';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<KDSOrder[]>(initialOrders);
  const [tables, setTables] = useState<Table[]>(initialTables);
  const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory);
  
  // White-label dynamic branding settings
  const [config, setConfig] = useState<BrandConfig>({
    restaurantName: 'Karachi Biryani & Catering House',
    tagline: "World's Best Restaurant, Catering & Food Business Platform",
    primaryColor: '#D4AF37', // Gold
    currency: 'PKR',
    whatsappNumber: '923001234567',
    language: 'English',
    logoText: 'Karachi'
  });

  // QR Code generator simulation
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [qrType, setQrType] = useState<'menu' | 'loyalty' | 'payment'>('menu');

  // Loyalty reward points state
  const [loyaltyPoints, setLoyaltyPoints] = useState(650);
  const [membershipTier, setMembershipTier] = useState<'Gold' | 'Platinum'>('Gold');

  const addItemsFromVoice = (productId: string, qty: number) => {
    const product = mockProducts.find(p => p.id === productId);
    if (!product) return;

    setCart(prev => {
      const existing = prev.find(item => item.product.id === productId);
      if (existing) {
        return prev.map(item => 
          item.product.id === productId 
            ? { ...item, quantity: item.quantity + qty } 
            : item
        );
      } else {
        return [...prev, { product, quantity: qty, selectedSpice: product.spiceLevel }];
      }
    });
  };

  const handleOrderSubmission = (customerName: string, items: { name: string; qty: number; spice: string }[], totalPrice: number, type: 'Delivery' | 'Pickup') => {
    const orderId = 'ORD-' + Math.floor(1000 + Math.random() * 9000);
    const newOrder: KDSOrder = {
      id: orderId,
      customerName,
      items,
      status: 'Received',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      timer: 20,
      totalPrice,
      deliveryType: type
    };

    setOrders(prev => [newOrder, ...prev]);

    // Deduct stock simulation
    setInventory(prev => prev.map(invItem => {
      if (invItem.id === 'i1') { // Rice
        return { ...invItem, stock: Math.max(0, invItem.stock - 2) };
      }
      if (invItem.id === 'i3') { // Chicken
        return { ...invItem, stock: Math.max(0, invItem.stock - 1) };
      }
      return invItem;
    }));

    // Add loyalty points
    setLoyaltyPoints(prev => {
      const added = Math.round(totalPrice * 0.05); // 5% cashbacks
      const nextPoints = prev + added;
      if (nextPoints >= 1000) setMembershipTier('Platinum');
      return nextPoints;
    });
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'home':
        return (
          <Home 
            products={mockProducts} 
            onNavigate={setActiveTab} 
            brandName={config.restaurantName}
            tagline={config.tagline}
          />
        );
      case 'menu':
        return (
          <Menu 
            products={mockProducts}
            cart={cart}
            setCart={setCart}
            onSubmitOrder={handleOrderSubmission}
            currency={config.currency}
          />
        );
      case 'catering':
        return (
          <Catering 
            tables={tables}
            setTables={setTables}
          />
        );
      case 'kds':
        return <KDS orders={orders} setOrders={setOrders} />;
      case 'analytics':
        return <Analytics inventory={inventory} setInventory={setInventory} />;
      case 'saas':
        return <SaaSAdmin config={config} setConfig={setConfig} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col justify-between selection:bg-luxury-gold/30 selection:text-luxury-gold">
      
      {/* BRAND NAVIGATION HEADER */}
      <header className="sticky top-0 z-40 bg-zinc-950/80 backdrop-blur-md border-b border-luxury-gold/15 py-4">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Brand Logo Text */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div 
              className="w-10 h-10 rounded-xl flex items-center justify-center font-serif text-xl font-black transition-all group-hover:scale-105"
              style={{ 
                background: `linear-gradient(135deg, ${config.primaryColor} 0%, #AA7C11 100%)`,
                color: '#0A0A0A'
              }}
            >
              {config.logoText[0] || 'K'}
            </div>
            <div>
              <span className="font-serif font-black text-xl uppercase tracking-wider block" style={{ color: config.primaryColor }}>
                {config.restaurantName.split(' ')[0]}
              </span>
              <span className="text-[9px] uppercase tracking-widest text-zinc-400 font-bold block -mt-1 group-hover:text-white transition-colors">
                Shahi Dining & Catering
              </span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex gap-6 text-xs uppercase font-extrabold tracking-wider text-zinc-400">
            <button 
              onClick={() => setActiveTab('home')}
              className={`hover:text-white transition-colors py-1.5 px-3 rounded-lg ${activeTab === 'home' ? 'text-white bg-zinc-900 border border-zinc-800' : ''}`}
            >
              Home
            </button>
            <button 
              onClick={() => setActiveTab('menu')}
              className={`hover:text-white transition-colors py-1.5 px-3 rounded-lg ${activeTab === 'menu' ? 'text-white bg-zinc-900 border border-zinc-800' : ''}`}
            >
              Order Menu
            </button>
            <button 
              onClick={() => setActiveTab('catering')}
              className={`hover:text-white transition-colors py-1.5 px-3 rounded-lg ${activeTab === 'catering' ? 'text-white bg-zinc-900 border border-zinc-800' : ''}`}
            >
              Catering & VIP
            </button>
            <button 
              onClick={() => setActiveTab('kds')}
              className={`hover:text-white transition-colors py-1.5 px-3 rounded-lg flex items-center gap-1.5 ${activeTab === 'kds' ? 'text-white bg-zinc-900 border border-zinc-800' : ''}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping"></span>
              Kitchen KDS
            </button>
            <button 
              onClick={() => setActiveTab('analytics')}
              className={`hover:text-white transition-colors py-1.5 px-3 rounded-lg ${activeTab === 'analytics' ? 'text-white bg-zinc-900 border border-zinc-800' : ''}`}
            >
              Analytics
            </button>
            <button 
              onClick={() => setActiveTab('saas')}
              className={`hover:text-white transition-colors py-1.5 px-3 rounded-lg ${activeTab === 'saas' ? 'text-white bg-zinc-900 border border-zinc-800' : ''}`}
            >
              SaaS Admin
            </button>
          </nav>

          {/* Action side: Loyalty display & QR Code generator trigger */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex flex-col text-right">
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Loyalty Club</span>
              <span className="text-xs font-bold text-luxury-gold flex items-center gap-1">
                <Award className="w-3.5 h-3.5" /> {membershipTier} ({loyaltyPoints} pts)
              </span>
            </div>

            <button 
              onClick={() => setQrModalOpen(true)}
              className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-850 text-luxury-gold border border-luxury-gold/25 hover:border-luxury-gold transition-all"
              title="Generate QR Menu Code"
            >
              <QrCode className="w-4 h-4" />
            </button>

            {/* Mobile Nav Button */}
            <select 
              value={activeTab}
              onChange={(e) => setActiveTab(e.target.value)}
              className="md:hidden bg-zinc-900 border border-zinc-800 text-xs px-2 py-1.5 rounded-lg text-white"
            >
              <option value="home">Home</option>
              <option value="menu">Order Menu</option>
              <option value="catering">Catering & VIP</option>
              <option value="kds">Kitchen KDS</option>
              <option value="analytics">Analytics</option>
              <option value="saas">SaaS Admin</option>
            </select>
          </div>
        </div>
      </header>

      {/* CORE CONTENT LAYOUT */}
      <main className="max-w-7xl mx-auto px-6 flex-1 w-full">
        {renderActiveTab()}
      </main>

      {/* FOOTER SYSTEM */}
      <footer className="bg-zinc-950 border-t border-zinc-900 py-10 mt-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-xs text-zinc-400">
          <div className="space-y-4">
            <h4 className="font-serif font-black text-sm uppercase tracking-wider" style={{ color: config.primaryColor }}>
              {config.restaurantName}
            </h4>
            <p className="leading-relaxed">
              Serving the authentic taste of Sindhi seasonings, premium gold-dusted mutton shanks, and royal catering events since 1994.
            </p>
          </div>

          <div className="space-y-3">
            <h5 className="font-bold text-white uppercase tracking-widest text-[10px]">Royal Loyalty Privileges</h5>
            <ul className="space-y-1.5">
              <li className="flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 text-luxury-gold fill-luxury-gold" />
                <span>Gold membership unlocks 5% cashback on invoices</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 text-luxury-gold fill-luxury-gold" />
                <span>Platinum unlocks VIP table maps & priority KDS scheduling</span>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="font-bold text-white uppercase tracking-widest text-[10px]">Franchise Inquiries</h5>
            <p className="leading-relaxed">
              Manage multi-branch setups, inventories, local taxes, and menus directly via the white-label panel or contact our executive desk.
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 border-t border-zinc-900/60 mt-8 pt-6 text-center text-[10px] text-zinc-650">
          &copy; {new Date().getFullYear()} {config.restaurantName}. All royal rights reserved. Powered by Food SaaS Platform.
        </div>
      </footer>

      {/* FLOATING SHAHI ASSISTANTS */}
      <WhatsAppButton cart={cart} whatsappNumber={config.whatsappNumber} />
      <VoiceOrdering products={mockProducts} onAddItems={addItemsFromVoice} />
      <AIChatbot />

      {/* POPUP MODAL: QR CODE MENU SIMULATOR */}
      {qrModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4">
          <div className="glass-premium rounded-2xl max-w-sm w-full border border-luxury-gold/30 p-6 space-y-6 relative text-center">
            <button 
              onClick={() => setQrModalOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-white"
            >
              ✕
            </button>

            <div>
              <h3 className="font-serif font-bold text-lg text-luxury-gold">Shahi QR System</h3>
              <p className="text-[10px] text-zinc-400 mt-0.5">Instant menu links & checkouts generator</p>
            </div>

            {/* QR Selection tabs */}
            <div className="grid grid-cols-3 gap-1 bg-zinc-900 p-1 rounded-xl text-[10px]">
              <button
                onClick={() => setQrType('menu')}
                className={`py-1.5 rounded-lg transition-all ${qrType === 'menu' ? 'bg-luxury-gold text-luxury-black font-extrabold' : 'text-zinc-400'}`}
              >
                Digital Menu
              </button>
              <button
                onClick={() => setQrType('loyalty')}
                className={`py-1.5 rounded-lg transition-all ${qrType === 'loyalty' ? 'bg-luxury-gold text-luxury-black font-extrabold' : 'text-zinc-400'}`}
              >
                Loyalty card
              </button>
              <button
                onClick={() => setQrType('payment')}
                className={`py-1.5 rounded-lg transition-all ${qrType === 'payment' ? 'bg-luxury-gold text-luxury-black font-extrabold' : 'text-zinc-400'}`}
              >
                Table checkout
              </button>
            </div>

            {/* Simulated QR Code SVG */}
            <div className="bg-white p-4 rounded-xl max-w-[200px] mx-auto border border-luxury-gold/25 shadow-gold-glow">
              <svg className="w-full h-full text-zinc-950" viewBox="0 0 100 100" fill="currentColor">
                {/* QR Code mock patterns */}
                <path d="M0 0 h25 v25 h-25 z M75 0 h25 v25 h-25 z M0 75 h25 v25 h-25 z" />
                <path d="M5 5 h15 v15 h-15 z M80 5 h15 v15 h-15 z M5 80 h15 v15 h-15 z" />
                <path d="M35 10 h10 v5 h-10 z M55 15 h15 v10 h-15 z M45 45 h10 v10 h-10 z M65 45 h15 v5 h-15 z M15 35 h25 v5 h-25 z M55 75 h15 v15 h-15 z M75 60 h10 v15 h-10 z" />
                <rect x="42" y="42" width="16" height="16" fill="#D4AF37" rx="3" />
                <circle cx="50" cy="50" r="3" fill="black" />
              </svg>
            </div>

            <div className="text-xs text-zinc-350 space-y-1">
              <p className="font-semibold text-white">
                {qrType === 'menu' && 'Digital Dine-In Menu'}
                {qrType === 'loyalty' && `Gold Card: Kamran Mughal`}
                {qrType === 'payment' && 'Table Checkout Link'}
              </p>
              <p className="text-[10px] text-zinc-500">
                {qrType === 'menu' && 'Print and place on restaurant tables for guest orders.'}
                {qrType === 'loyalty' && `Present at checkout desk to claim Rs. ${loyaltyPoints} cashback.`}
                {qrType === 'payment' && 'Scan to complete invoice payments at Table 4.'}
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
