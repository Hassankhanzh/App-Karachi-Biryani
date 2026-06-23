import React, { useState } from 'react';
import { MessageCircle, X, ExternalLink, Calendar, ShoppingBag, ShieldAlert } from 'lucide-react';
import type { CartItem } from '../types';

interface WhatsAppButtonProps {
  cart: CartItem[];
  whatsappNumber: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ cart, whatsappNumber }) => {
  const [isOpen, setIsOpen] = useState(false);

  const formatCartText = () => {
    if (cart.length === 0) return 'Salaam! I would like to make an inquiry.';
    let text = 'Salaam Karachi Biryani House! I would like to place an order:\n\n';
    cart.forEach((item, idx) => {
      text += `${idx + 1}. ${item.product.name} (Qty: ${item.quantity}, Spice: ${item.selectedSpice})\n`;
    });
    const total = cart.reduce((acc, curr) => acc + (curr.product.discountPrice || curr.product.price) * curr.quantity, 0);
    text += `\nTotal Amount: Rs. ${total}\nPayment Method: Cash on Delivery\nThank you!`;
    return encodeURIComponent(text);
  };

  const getWhatsAppLink = (type: 'order' | 'catering' | 'support') => {
    let text = '';
    if (type === 'order') {
      text = formatCartText();
    } else if (type === 'catering') {
      text = encodeURIComponent('Salaam! I want to inquire about Wedding/Event Catering services. Please share details and pricing.');
    } else {
      text = encodeURIComponent('Salaam! I need support regarding my recent order/delivery status.');
    }
    return `https://wa.me/${whatsappNumber}?text=${text}`;
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="w-80 bg-zinc-950 border border-emerald-500/30 rounded-2xl p-4 shadow-xl shadow-emerald-950/20 flex flex-col gap-3 transition-all duration-300">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">WhatsApp Assistant</h4>
                <p className="text-[10px] text-emerald-400">Online • Auto-Response</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="text-xs text-zinc-300 space-y-2">
            <p>Connect instantly with our Shahi desk via WhatsApp for ordering & events.</p>
            {cart.length > 0 && (
              <div className="p-2 rounded bg-emerald-950/20 border border-emerald-500/20 text-[11px] text-emerald-300 flex items-center gap-1.5">
                <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                <span>You have items in your cart. You can send them directly!</span>
              </div>
            )}
          </div>

          <div className="grid gap-2 text-xs">
            <a 
              href={getWhatsAppLink('order')} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex justify-between items-center p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 hover:bg-emerald-950/10 text-white transition-all group"
            >
              <span className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-emerald-400" />
                <span>{cart.length > 0 ? 'Send Active Cart' : 'Quick Order'}</span>
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-400" />
            </a>

            <a 
              href={getWhatsAppLink('catering')} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex justify-between items-center p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 hover:bg-emerald-950/10 text-white transition-all group"
            >
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>Catering & Event Inquiries</span>
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-amber-400" />
            </a>

            <a 
              href={getWhatsAppLink('support')} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex justify-between items-center p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 hover:bg-emerald-950/10 text-white transition-all group"
            >
              <span className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-sky-400" />
                <span>Customer Care & Refunds</span>
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-sky-400" />
            </a>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-emerald-600 hover:bg-emerald-500 text-white p-4 rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 border border-emerald-400/20 group"
        >
          <MessageCircle className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        </button>
      )}
    </div>
  );
};
