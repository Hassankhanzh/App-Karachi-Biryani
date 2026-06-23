import React, { useState } from 'react';
import { Mic, X } from 'lucide-react';
import type { Product } from '../types';

interface VoiceOrderingProps {
  products: Product[];
  onAddItems: (productId: string, qty: number) => void;
}

export const VoiceOrdering: React.FC<VoiceOrderingProps> = ({ products, onAddItems }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [recognizedText, setRecognizedText] = useState('');
  const [statusMessage, setStatusMessage] = useState('Click to speak your order...');

  const simulateSpeech = (phrase: string) => {
    setIsListening(true);
    setRecognizedText('');
    setStatusMessage('Listening to your royal voice...');

    setTimeout(() => {
      setRecognizedText(`"${phrase}"`);
      setStatusMessage('AI Speech-to-Text Parsing...');
      
      setTimeout(() => {
        setIsListening(false);
        // Parse phrase:
        let matched = false;
        let details: string[] = [];

        if (phrase.includes('Mutton Biryani')) {
          onAddItems('b1', 1);
          details.push('1x Luxury Gold Nalli Mutton Biryani');
          matched = true;
        }
        if (phrase.includes('Chicken Biryani')) {
          const qty = phrase.includes('Two') ? 2 : 1;
          onAddItems('b2', qty);
          details.push(`${qty}x Karachi Special Chicken Biryani`);
          matched = true;
        }
        if (phrase.includes('Cooler') || phrase.includes('Drinks')) {
          const qty = phrase.includes('Two') || phrase.includes('two') ? 2 : 1;
          onAddItems('dr1', qty);
          details.push(`${qty}x Royal Mint Lychee Cooler`);
          matched = true;
        }
        if (phrase.includes('Kheer') || phrase.includes('Dessert')) {
          onAddItems('d1', 1);
          details.push('1x Zafrani Kheer Shahi Deig');
          matched = true;
        }

        if (matched) {
          setStatusMessage(`Success! Added to cart: ${details.join(', ')}`);
        } else {
          setStatusMessage("Sorry, we couldn't parse the items. Please try again with clear keywords.");
        }
      }, 1000);
    }, 1500);
  };

  return (
    <div className="fixed bottom-6 right-44 z-50">
      {isOpen ? (
        <div className="w-80 bg-zinc-950 border border-luxury-gold/30 rounded-2xl p-4 shadow-xl shadow-black/80 flex flex-col gap-3 transition-all duration-300">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-luxury-gold/10 text-luxury-gold">
                <Mic className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-luxury-gold text-sm">Voice Order Assistant</h4>
                <p className="text-[10px] text-zinc-400">AI Speech • {products.length} Items</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-col items-center py-4 gap-3 bg-luxury-charcoal/50 rounded-xl border border-zinc-900">
            <button 
              onClick={() => simulateSpeech('One Mutton Biryani and one Cooler')}
              disabled={isListening}
              className={`p-5 rounded-full transition-all relative ${
                isListening 
                  ? 'bg-luxury-orange/20 text-luxury-orange border border-luxury-orange animate-pulse' 
                  : 'bg-luxury-gold/10 hover:bg-luxury-gold/20 text-luxury-gold border border-luxury-gold/20 hover:scale-105'
              }`}
            >
              {isListening ? <Mic className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
              {isListening && (
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-luxury-orange opacity-75"></span>
                </span>
              )}
            </button>
            
            <div className="text-center px-4">
              <p className="text-xs font-semibold text-zinc-200">{statusMessage}</p>
              {recognizedText && (
                <p className="text-xs italic text-luxury-gold mt-1 font-serif">{recognizedText}</p>
              )}
            </div>
          </div>

          <div className="text-[10px] text-zinc-400 space-y-2">
            <p className="font-semibold text-zinc-300">Click a simulation preset to try:</p>
            <div className="grid gap-1">
              <button 
                onClick={() => simulateSpeech('One Mutton Biryani and one Cooler')}
                disabled={isListening}
                className="text-left px-2 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 text-[10px] truncate"
              >
                🎙️ "One Mutton Biryani and one Cooler"
              </button>
              <button 
                onClick={() => simulateSpeech('Two Chicken Biryanis and Kheer')}
                disabled={isListening}
                className="text-left px-2 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 text-[10px] truncate"
              >
                🎙️ "Two Chicken Biryanis and Kheer"
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-luxury-orange/90 hover:bg-luxury-orange text-white p-4 rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 border border-luxury-orange/20 group"
        >
          <Mic className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        </button>
      )}
    </div>
  );
};
