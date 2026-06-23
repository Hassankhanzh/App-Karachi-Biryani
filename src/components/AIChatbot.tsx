import React, { useState } from 'react';
import { X, Send, Bot, User, Sparkles } from 'lucide-react';

interface Message {
  sender: 'bot' | 'user';
  text: string;
  lang?: string;
}

export const AIChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'bot', text: 'Salaam! Welcome to Karachi Biryani & Catering House AI Assistant. How can I delight your palate today?' }
  ]);
  const [input, setInput] = useState('');
  const [currentLang, setCurrentLang] = useState<'en' | 'ur' | 'ar'>('en');

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const newMessages: Message[] = [...messages, { sender: 'user', text }];
    setMessages(newMessages);
    setInput('');

    // Generate simulated reply
    setTimeout(() => {
      let reply = '';
      const promptLower = text.toLowerCase();

      if (currentLang === 'ur' || promptLower.includes('urdu') || promptLower.includes('اردو')) {
        setCurrentLang('ur');
        if (promptLower.includes('biryani') || promptLower.includes('بریانی')) {
          reply = 'ہمارا مشورہ ہے کہ آپ لگژری گولڈ نلی مٹن بریانی آزمائیں، یہ ہماری سب سے مشہور اور پریمیم ڈش ہے!';
        } else if (promptLower.includes('catering') || promptLower.includes('کیٹرنگ') || promptLower.includes('شادی')) {
          reply = 'ہم شادی، ولیمہ اور دیگر تقاریب کے لیے بہترین شاہی کیٹرنگ سروس پیش کرتے ہیں۔ معلومات حاصل کرنے کے لیے "Catering" ٹیب دیکھیں۔';
        } else {
          reply = 'جی فرمائیے، میں آپ کی کیا مدد کر سکتا ہوں؟ آپ ہمارے مینو، کیٹرنگ سروسز، یا آرڈر کے بارے میں پوچھ سکتے ہیں۔';
        }
      } else if (currentLang === 'ar' || promptLower.includes('arabic') || promptLower.includes('عربي')) {
        setCurrentLang('ar');
        if (promptLower.includes('biryani') || promptLower.includes('برياني')) {
          reply = 'نوصي بـ "Luxury Gold Nalli Mutton Biryani" مع الذهب الصالح للأكل عيار 24، إنها تحفة المطبخ السِندي لدينا!';
        } else {
          reply = 'مرحباً بك في البيت الملكي للبرياني الكراتشي. كيف يمكنني مساعدتك اليوم في طلبك أو حجز المناسبات؟';
        }
      } else {
        // English defaults
        if (promptLower.includes('biryani') || promptLower.includes('best seller')) {
          reply = 'Our crowd favorite is the "Luxury Gold Nalli Mutton Biryani" embellished with 24k gold leaf. For chicken lovers, the "Karachi Special Chicken Biryani" is an absolute must-try!';
        } else if (promptLower.includes('catering') || promptLower.includes('wedding') || promptLower.includes('event')) {
          reply = 'We provide complete premium catering with live copper deig cooking, waiters, and event setups. Try our "AI Catering Calculator" in the Catering tab to get an instant quote!';
        } else if (promptLower.includes('order') || promptLower.includes('ord-')) {
          reply = 'Your order is currently being prepared in our kitchen. You can monitor its live cooking countdown in the "Kitchen KDS" tab!';
        } else if (promptLower.includes('discount') || promptLower.includes('coupon')) {
          reply = 'Apply the loyalty code "GOLD500" at checkout to redeem 500 reward points for a flat Rs. 500 discount!';
        } else {
          reply = "I'd be glad to help! You can ask me to recommend a catering menu, explain spices, list allergens, or track a delivery order.";
        }
      }

      setMessages(prev => [...prev, { sender: 'bot', text: reply }]);
    }, 800);
  };

  const setLanguage = (lang: 'en' | 'ur' | 'ar') => {
    setCurrentLang(lang);
    let intro = '';
    if (lang === 'en') intro = 'Switching to English. How can I assist you with your catering or orders?';
    if (lang === 'ur') intro = 'اردو زبان منتخب کر لی گئی ہے۔ آپ کیٹرنگ یا بریانی کے آرڈر کے بارے میں کچھ بھی پوچھ سکتے ہیں۔';
    if (lang === 'ar') intro = 'تم تحويل اللغة إلى العربية. كيف يمكنني خدمتك في طلبات الطعام والضيافة الفاخرة؟';

    setMessages(prev => [...prev, { sender: 'bot', text: intro }]);
  };

  return (
    <div className="fixed bottom-6 right-24 z-50">
      {isOpen ? (
        <div className="w-96 h-[500px] glass-premium rounded-2xl flex flex-col overflow-hidden shadow-gold-glow border border-luxury-gold/30 transition-all duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-luxury-black via-luxury-charcoal to-luxury-black p-4 border-b border-luxury-gold/20 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-luxury-gold/10 border border-luxury-gold/30">
                <Bot className="w-5 h-5 text-luxury-gold animate-pulse" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-luxury-gold flex items-center gap-1">
                  Karachi Shahi AI <Sparkles className="w-3.5 h-3.5 text-luxury-gold/80" />
                </h3>
                <p className="text-[10px] text-zinc-400">English, اردو & العربية</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Languages Selector */}
          <div className="px-4 py-2 bg-luxury-charcoal/50 border-b border-luxury-gold/10 flex gap-2 justify-center text-xs">
            <button 
              onClick={() => setLanguage('en')} 
              className={`px-2 py-0.5 rounded border transition-all ${currentLang === 'en' ? 'border-luxury-gold bg-luxury-gold/10 text-luxury-gold' : 'border-zinc-700 text-zinc-400 hover:text-white'}`}
            >
              English
            </button>
            <button 
              onClick={() => setLanguage('ur')} 
              className={`px-2 py-0.5 rounded border transition-all ${currentLang === 'ur' ? 'border-luxury-gold bg-luxury-gold/10 text-luxury-gold' : 'border-zinc-700 text-zinc-400 hover:text-white'}`}
            >
              اردو
            </button>
            <button 
              onClick={() => setLanguage('ar')} 
              className={`px-2 py-0.5 rounded border transition-all ${currentLang === 'ar' ? 'border-luxury-gold bg-luxury-gold/10 text-luxury-gold' : 'border-zinc-700 text-zinc-400 hover:text-white'}`}
            >
              العربية
            </button>
          </div>

          {/* Messages list */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                {m.sender !== 'user' && (
                  <div className="w-7 h-7 rounded-full bg-luxury-gold/10 border border-luxury-gold/30 flex items-center justify-center text-luxury-gold text-xs font-bold">
                    AI
                  </div>
                )}
                <div 
                  className={`max-w-[75%] p-3 rounded-2xl text-sm leading-relaxed ${
                    m.sender === 'user' 
                      ? 'bg-luxury-gold text-luxury-black font-semibold rounded-tr-none' 
                      : 'bg-zinc-900/90 border border-zinc-800 text-zinc-100 rounded-tl-none'
                  }`}
                >
                  {m.text}
                </div>
                {m.sender === 'user' && (
                  <div className="w-7 h-7 rounded-full bg-luxury-gold/20 border border-luxury-gold flex items-center justify-center text-luxury-gold text-xs">
                    <User className="w-4 h-4 text-luxury-gold" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quick options */}
          <div className="px-4 py-2 border-t border-luxury-gold/10 bg-luxury-charcoal/30 flex gap-2 overflow-x-auto whitespace-nowrap text-[11px] scrollbar-thin">
            <button 
              onClick={() => handleSend('Recommend your best Biryani')}
              className="px-2.5 py-1 rounded-full border border-luxury-gold/20 hover:border-luxury-gold/60 text-zinc-300 hover:text-luxury-gold transition-all"
            >
              👑 Best Biryani?
            </button>
            <button 
              onClick={() => handleSend('How does Wedding Catering calculate?')}
              className="px-2.5 py-1 rounded-full border border-luxury-gold/20 hover:border-luxury-gold/60 text-zinc-300 hover:text-luxury-gold transition-all"
            >
              👰 Wedding Plan?
            </button>
            <button 
              onClick={() => handleSend('Tell me active coupon codes')}
              className="px-2.5 py-1 rounded-full border border-luxury-gold/20 hover:border-luxury-gold/60 text-zinc-300 hover:text-luxury-gold transition-all"
            >
              🏷️ Discount Coupon?
            </button>
          </div>

          {/* Input field */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(input); }} 
            className="p-3 border-t border-luxury-gold/20 bg-luxury-black/80 flex gap-2"
          >
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={currentLang === 'ur' ? 'یہاں لکھیں۔۔۔' : currentLang === 'ar' ? 'اكتب هنا...' : 'Ask about dishes, wedding events...'}
              className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-luxury-gold/50"
            />
            <button 
              type="submit"
              className="bg-luxury-gold hover:bg-luxury-goldDark text-luxury-black p-2.5 rounded-xl transition-all hover:scale-105 shadow-gold-glow"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-luxury-gold hover:bg-luxury-goldDark text-luxury-black p-4 rounded-full shadow-gold-glow-lg flex items-center justify-center transition-all hover:scale-110 relative border border-luxury-goldLight/20 group"
        >
          <Bot className="w-6 h-6 animate-pulse group-hover:rotate-12 transition-transform" />
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-luxury-orange opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-luxury-orange border border-black"></span>
          </span>
        </button>
      )}
    </div>
  );
};
