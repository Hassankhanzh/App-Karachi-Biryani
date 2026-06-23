import React, { useState } from 'react';
import type { BrandConfig } from '../types';
import { Settings, Save, CheckCircle, RefreshCcw, Landmark, Palette, Languages } from 'lucide-react';

interface SaaSAdminProps {
  config: BrandConfig;
  setConfig: React.Dispatch<React.SetStateAction<BrandConfig>>;
}

export const SaaSAdmin: React.FC<SaaSAdminProps> = ({ config, setConfig }) => {
  const [formName, setFormName] = useState(config.restaurantName);
  const [formTagline, setFormTagline] = useState(config.tagline);
  const [formColor, setFormColor] = useState(config.primaryColor);
  const [formCurrency, setFormCurrency] = useState(config.currency);
  const [formWhatsapp, setFormWhatsapp] = useState(config.whatsappNumber);
  const [formLang, setFormLang] = useState(config.language);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setConfig({
      restaurantName: formName,
      tagline: formTagline,
      primaryColor: formColor,
      currency: formCurrency,
      whatsappNumber: formWhatsapp,
      language: formLang,
      logoText: formName.split(' ')[0] || 'Karachi'
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleReset = () => {
    setFormName('Karachi Biryani & Catering House');
    setFormTagline("World's Best Restaurant, Catering & Food Business Platform");
    setFormColor('#D4AF37');
    setFormCurrency('PKR');
    setFormWhatsapp('923001234567');
    setFormLang('English');
  };

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 pb-20 mt-4">
      {/* Configuration Form (7 Cols) */}
      <form onSubmit={handleSave} className="lg:col-span-7 glass-premium rounded-2xl p-6 border border-luxury-gold/20 space-y-6">
        <div className="flex justify-between items-center border-b border-zinc-850 pb-3">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-luxury-gold" />
            <h3 className="font-serif font-bold text-lg text-white">White-Label Tenant Console</h3>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="text-[10px] text-zinc-550 hover:text-white uppercase font-bold tracking-widest flex items-center gap-1 transition-colors"
          >
            <RefreshCcw className="w-3 h-3" /> Reset Default
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* Restaurant Name */}
          <div className="space-y-1.5 col-span-2">
            <label className="text-zinc-400 font-bold uppercase tracking-wider">Restaurant Brand Name:</label>
            <input 
              type="text"
              required
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 text-sm px-3.5 py-2.5 rounded-xl text-white focus:outline-none focus:border-luxury-gold/50"
            />
          </div>

          {/* Tagline */}
          <div className="space-y-1.5 col-span-2">
            <label className="text-zinc-400 font-bold uppercase tracking-wider">Brand Tagline / Mission:</label>
            <input 
              type="text"
              required
              value={formTagline}
              onChange={(e) => setFormTagline(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 text-sm px-3.5 py-2.5 rounded-xl text-white focus:outline-none focus:border-luxury-gold/50"
            />
          </div>

          {/* Primary Color Palette */}
          <div className="space-y-1.5">
            <label className="text-zinc-400 font-bold uppercase tracking-wider flex items-center gap-1">
              <Palette className="w-3.5 h-3.5 text-luxury-gold" />
              <span>Theme Accent Color:</span>
            </label>
            <select
              value={formColor}
              onChange={(e) => setFormColor(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 text-sm px-3.5 py-2.5 rounded-xl text-white focus:outline-none focus:border-luxury-gold/50 cursor-pointer"
            >
              <option value="#D4AF37">Luxury Gold (#D4AF37)</option>
              <option value="#FF8C00">Warm Royal Orange (#FF8C00)</option>
              <option value="#34D399">Emerald Green (#34D399)</option>
              <option value="#E2E8F0">Minimal Slate (#E2E8F0)</option>
            </select>
          </div>

          {/* Currency Localization */}
          <div className="space-y-1.5">
            <label className="text-zinc-400 font-bold uppercase tracking-wider flex items-center gap-1">
              <Landmark className="w-3.5 h-3.5 text-luxury-gold" />
              <span>Currency / Locale:</span>
            </label>
            <select
              value={formCurrency}
              onChange={(e) => setFormCurrency(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 text-sm px-3.5 py-2.5 rounded-xl text-white focus:outline-none focus:border-luxury-gold/50 cursor-pointer"
            >
              <option value="PKR">Pakistani Rupee (PKR)</option>
              <option value="USD">United States Dollar (USD)</option>
              <option value="AED">United Arab Emirates Dirham (AED)</option>
            </select>
          </div>

          {/* WhatsApp Support Number */}
          <div className="space-y-1.5">
            <label className="text-zinc-400 font-bold uppercase tracking-wider">WhatsApp Contact Number:</label>
            <input 
              type="text"
              required
              value={formWhatsapp}
              onChange={(e) => setFormWhatsapp(e.target.value)}
              placeholder="e.g. 923001234567"
              className="w-full bg-zinc-900 border border-zinc-800 text-sm px-3.5 py-2.5 rounded-xl text-white focus:outline-none focus:border-luxury-gold/50"
            />
          </div>

          {/* Primary Language */}
          <div className="space-y-1.5">
            <label className="text-zinc-400 font-bold uppercase tracking-wider flex items-center gap-1">
              <Languages className="w-3.5 h-3.5 text-luxury-gold" />
              <span>Default Language:</span>
            </label>
            <select
              value={formLang}
              onChange={(e) => setFormLang(e.target.value as 'English' | 'Urdu' | 'Arabic')}
              className="w-full bg-zinc-900 border border-zinc-800 text-sm px-3.5 py-2.5 rounded-xl text-white focus:outline-none focus:border-luxury-gold/50 cursor-pointer"
            >
              <option value="English">English</option>
              <option value="Urdu">Urdu (اردو)</option>
              <option value="Arabic">Arabic (العربية)</option>
            </select>
          </div>
        </div>

        {isSaved && (
          <div className="p-3 bg-emerald-950/20 border border-emerald-800/30 rounded-xl text-emerald-350 flex items-center gap-2 text-xs">
            <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>Success! SaaS rebrand options saved & updated instantly.</span>
          </div>
        )}

        <div className="pt-2 border-t border-zinc-850">
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-luxury-gold to-luxury-goldDark text-luxury-black font-extrabold uppercase tracking-widest text-center shadow-gold-glow flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" /> Save Brand Configuration
          </button>
        </div>
      </form>

      {/* Brand Preview (5 Cols) */}
      <div className="lg:col-span-5 space-y-6">
        <div className="glass-premium rounded-2xl p-6 border border-luxury-gold/25 shadow-gold-glow space-y-4">
          <div className="border-b border-zinc-850 pb-2.5">
            <h4 className="font-serif font-bold text-base text-white">Live Frontend Tenant Preview</h4>
            <p className="text-[10px] text-zinc-400 mt-0.5">Real-time simulation of rebranding results</p>
          </div>

          {/* Mini Browser mockup */}
          <div className="bg-[#050505] rounded-xl overflow-hidden border border-zinc-800 shadow-xl flex flex-col text-xs h-64 justify-between">
            {/* Browser top-bar */}
            <div className="bg-zinc-900 px-3 py-2 border-b border-zinc-850 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 block"></span>
              <span className="text-[8px] bg-zinc-950 text-zinc-400 px-2 py-0.5 rounded ml-2 grow font-mono select-none">
                https://{formName.toLowerCase().replace(/[^a-z0-9]/g, '')}.foodsaas.com
              </span>
            </div>

            {/* Simulated app header & contents */}
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div className="flex justify-between items-center pb-2 border-b border-zinc-900">
                <span className="font-serif font-black tracking-wider text-sm uppercase" style={{ color: formColor }}>
                  👑 {formName.split(' ')[0] || 'Karachi'}
                </span>
                <div className="flex gap-2 text-[9px] text-zinc-500 font-bold uppercase">
                  <span>Home</span>
                  <span>Menu</span>
                  <span>Events</span>
                </div>
              </div>

              <div className="text-center py-4 space-y-2">
                <h5 className="font-serif font-bold text-sm text-white">{formName}</h5>
                <p className="text-[9px] text-zinc-400 line-clamp-2 max-w-xs mx-auto leading-relaxed">{formTagline}</p>
              </div>

              <div className="flex justify-between items-center pt-2 border-t border-zinc-900">
                <span className="font-semibold text-zinc-400 text-[10px]">
                  Default Currency: <strong className="text-white">{formCurrency}</strong>
                </span>
                <span className="font-semibold text-zinc-400 text-[10px]">
                  Language: <strong className="text-white">{formLang}</strong>
                </span>
              </div>
            </div>
          </div>

          <div className="text-[10px] text-zinc-400 space-y-1 bg-black/60 p-3 rounded-lg border border-zinc-900">
            <span className="font-bold text-zinc-300 block uppercase tracking-wider">Multi-Tenant Scale Notice:</span>
            <p>
              Under our node.js white-label router, requests from matching subdomains resolve dynamically without rebuilding codes. Change colors and brand info above to see standard layouts adjust immediately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
