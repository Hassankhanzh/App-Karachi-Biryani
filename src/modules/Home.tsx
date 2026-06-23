import React from 'react';
import { Sparkles, Utensils, Calendar, PhoneCall, Star, TrendingUp, Flame } from 'lucide-react';
import type { Product } from '../types';

interface HomeProps {
  products: Product[];
  onNavigate: (tab: string) => void;
  brandName: string;
  tagline: string;
}

export const Home: React.FC<HomeProps> = ({ products, onNavigate, brandName, tagline }) => {
  const featuredProducts = products.filter(p => p.popularityScore >= 94);

  return (
    <div className="w-full space-y-16 pb-20">
      {/* HERO SECTION */}
      <div className="relative min-h-[85vh] flex items-center justify-center overflow-hidden rounded-3xl border border-luxury-gold/20 shadow-gold-glow mt-4">
        {/* Background Visual representation of Steam & Smoke using CSS */}
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1544025162-d76694265947?w=1600&auto=format&fit=crop&q=80')` }}>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/40"></div>
          {/* Sizzling Fire Embers overlay simulation */}
          <div className="absolute inset-0 mix-blend-screen opacity-40 pointer-events-none">
            <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-luxury-orange/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-luxury-gold/10 rounded-full blur-3xl animate-pulse"></div>
          </div>
          {/* Animated Steam Smoke overlay */}
          <div className="absolute inset-0 flex items-center justify-center smoke-effect pointer-events-none opacity-20">
            <div className="w-[120%] h-[120%] bg-gradient-radial from-white/10 to-transparent blur-2xl"></div>
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl text-center px-6 py-12 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-luxury-gold/10 border border-luxury-gold/30 mb-6 animate-bounce">
            <Sparkles className="w-4 h-4 text-luxury-gold" />
            <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold">24K Luxury Dining & Catering</span>
          </div>

          <h1 className="font-serif font-black text-5xl md:text-7xl uppercase tracking-tight leading-none mb-6">
            <span className="gold-gradient-text block">{brandName}</span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mb-10 font-sans font-light tracking-wide">
            {tagline}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center">
            <button 
              onClick={() => onNavigate('menu')}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-luxury-gold to-luxury-goldDark hover:from-luxury-goldDark hover:to-luxury-gold text-luxury-black font-extrabold uppercase tracking-wider text-sm transition-all duration-300 hover:scale-105 shadow-gold-glow-lg flex items-center gap-2"
            >
              <Utensils className="w-4 h-4" />
              Order Now
            </button>
            <button 
              onClick={() => onNavigate('catering')}
              className="px-8 py-4 rounded-xl glass hover:bg-luxury-gold/15 text-luxury-gold font-bold uppercase tracking-wider text-sm transition-all duration-300 border border-luxury-gold/40 hover:border-luxury-gold flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Book Catering
            </button>
            <a 
              href="https://wa.me/923001234567?text=Salaam!%20I%20want%20to%20place%20an%20order." 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-emerald-500 text-white font-bold uppercase tracking-wider text-sm transition-all duration-300 flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              WhatsApp Order
            </a>
          </div>
        </div>

        {/* Live Stream simulation overlay badge */}
        <div className="absolute bottom-6 left-6 z-10 flex items-center gap-2 bg-black/60 backdrop-blur px-3 py-1.5 rounded-full border border-luxury-orange/40 text-[10px] uppercase font-bold tracking-widest text-luxury-orange">
          <Flame className="w-3.5 h-3.5 animate-bounce text-luxury-orange" />
          <span>Live Tandoor Stream Active</span>
        </div>
      </div>

      {/* AI RECOMMENDED FOOD SHOWCASE */}
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-luxury-gold/10 pb-4">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl text-white font-bold tracking-wide flex items-center gap-2">
              👑 Royal Gastronomy Showcase <Sparkles className="w-5 h-5 text-luxury-gold" />
            </h2>
            <p className="text-zinc-400 text-sm mt-1">AI-curated best sellers and gold-dusted specialties</p>
          </div>
          <button 
            onClick={() => onNavigate('menu')}
            className="text-luxury-gold hover:text-white text-xs uppercase font-extrabold tracking-widest transition-colors"
          >
            Explore Entire Menu &rarr;
          </button>
        </div>

        {/* Product Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((p) => (
            <div 
              key={p.id}
              className="glass rounded-2xl overflow-hidden hover:shadow-gold-glow border border-luxury-gold/15 hover:border-luxury-gold/40 transition-all duration-300 group flex flex-col h-full"
            >
              {/* Product Image Panel */}
              <div className="relative h-64 overflow-hidden bg-zinc-950">
                <img 
                  src={p.image} 
                  alt={p.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                
                {/* Popularity score tag */}
                <div className="absolute top-4 left-4 bg-luxury-black/85 border border-luxury-gold/30 px-3 py-1 rounded-full text-[10px] font-bold text-luxury-gold uppercase tracking-wider flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-luxury-gold" />
                  <span>Popularity: {p.popularityScore}%</span>
                </div>

                {/* Categories tag */}
                <div className="absolute top-4 right-4 bg-luxury-gold text-luxury-black font-extrabold px-2.5 py-0.5 rounded text-[9px] uppercase tracking-wider">
                  {p.category}
                </div>
              </div>

              {/* Product Content Details */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-serif font-bold text-lg text-white group-hover:text-luxury-gold transition-colors leading-tight">
                      {p.name}
                    </h3>
                  </div>
                  <p className="text-[11px] text-luxury-gold font-bold text-right mb-2 italic tracking-wide">{p.urduName}</p>
                  <p className="text-zinc-400 text-xs line-clamp-3 leading-relaxed">
                    {p.description}
                  </p>
                </div>

                {/* Product Stats */}
                <div className="flex items-center justify-between text-xs border-t border-zinc-800 pt-4">
                  <span className="text-luxury-orange font-bold uppercase tracking-wider">
                    {p.spiceLevel} Spice
                  </span>
                  <div className="flex items-center gap-1 text-zinc-400">
                    <Star className="w-4 h-4 fill-luxury-gold text-luxury-gold" />
                    <span>4.9 (450+ reviews)</span>
                  </div>
                </div>

                {/* Prices & CTAs */}
                <div className="flex items-center justify-between pt-2">
                  <div>
                    {p.discountPrice ? (
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-bold text-luxury-gold">Rs. {p.discountPrice}</span>
                        <span className="text-xs text-zinc-500 line-through">Rs. {p.price}</span>
                      </div>
                    ) : (
                      <span className="text-xl font-bold text-luxury-gold">Rs. {p.price}</span>
                    )}
                  </div>
                  <button 
                    onClick={() => onNavigate('menu')}
                    className="px-4 py-2 rounded-lg bg-luxury-gold hover:bg-luxury-goldDark text-luxury-black text-xs font-bold uppercase tracking-wide transition-all"
                  >
                    Select & Order
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
