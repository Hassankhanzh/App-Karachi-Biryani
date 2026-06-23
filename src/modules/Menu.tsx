import React, { useState } from 'react';
import type { Product, CartItem } from '../types';
import { ShoppingCart, Trash2, Plus, Minus, Info, AlertTriangle, CheckCircle2, Ticket } from 'lucide-react';

interface MenuProps {
  products: Product[];
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  onSubmitOrder: (customerName: string, items: { name: string; qty: number; spice: string }[], totalPrice: number, type: 'Delivery' | 'Pickup') => void;
  currency: string;
}

export const Menu: React.FC<MenuProps> = ({ products, cart, setCart, onSubmitOrder, currency }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [spiceLevels, setSpiceLevels] = useState<{ [productId: string]: string }>({});
  const [customerNotes] = useState<{ [productId: string]: string }>({});
  
  // Checkout states
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryType, setDeliveryType] = useState<'Delivery' | 'Pickup'>('Delivery');
  const [paymentMethod, setPaymentMethod] = useState('Cash On Delivery');
  const [couponCode, setCouponCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponStatus, setCouponStatus] = useState('');
  const [createdOrderCode, setCreatedOrderCode] = useState('');

  // Info details popup
  const [infoProduct, setInfoProduct] = useState<Product | null>(null);

  const categories = ['All', 'Biryani', 'BBQ', 'Karahi', 'Desserts', 'Drinks'];

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const getPriceSymbol = () => {
    if (currency === 'USD') return '$';
    if (currency === 'AED') return 'AED ';
    return 'Rs. ';
  };

  const getPriceVal = (amount: number) => {
    if (currency === 'USD') return (amount / 280).toFixed(2);
    if (currency === 'AED') return (amount / 76).toFixed(1);
    return amount.toString();
  };

  const addToCart = (product: Product) => {
    const spice = spiceLevels[product.id] || product.spiceLevel;
    const notes = customerNotes[product.id] || '';
    
    const existing = cart.find(item => item.product.id === product.id && item.selectedSpice === spice);
    if (existing) {
      setCart(cart.map(item => 
        (item.product.id === product.id && item.selectedSpice === spice) 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
      ));
    } else {
      setCart([...cart, { product, quantity: 1, selectedSpice: spice, customNotes: notes }]);
    }
  };

  const updateQty = (product: Product, spice: string, change: number) => {
    const existing = cart.find(item => item.product.id === product.id && item.selectedSpice === spice);
    if (existing) {
      const newQty = existing.quantity + change;
      if (newQty <= 0) {
        setCart(cart.filter(item => !(item.product.id === product.id && item.selectedSpice === spice)));
      } else {
        setCart(cart.map(item => 
          (item.product.id === product.id && item.selectedSpice === spice)
            ? { ...item, quantity: newQty }
            : item
        ));
      }
    }
  };

  const applyCoupon = () => {
    if (couponCode.toUpperCase() === 'GOLD500') {
      setDiscountAmount(500);
      setCouponStatus('Coupon applied: Rs. 500 discount!');
    } else if (couponCode.toUpperCase() === 'FREEBIRYANI') {
      setDiscountAmount(950);
      setCouponStatus('Coupon applied: Free Karachi Special Chicken Biryani discount!');
    } else {
      setCouponStatus('Invalid coupon code.');
    }
  };

  const getSubtotal = () => {
    return cart.reduce((acc, curr) => {
      const price = curr.product.discountPrice || curr.product.price;
      return acc + price * curr.quantity;
    }, 0);
  };

  const getTotal = () => {
    const subtotal = getSubtotal();
    const final = subtotal - discountAmount;
    return final < 0 ? 0 : final;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) return;

    const orderItems = cart.map(c => ({
      name: c.product.name,
      qty: c.quantity,
      spice: c.selectedSpice
    }));

    const total = getTotal();
    const orderId = 'ORD-' + Math.floor(1000 + Math.random() * 9000);
    setCreatedOrderCode(orderId);

    // Call submit order to inject into KDS
    onSubmitOrder(customerName, orderItems, total, deliveryType);

    setCart([]);
    setDiscountAmount(0);
    setCouponCode('');
    setCouponStatus('');
    setCheckoutStep('success');
  };

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 pb-20 mt-4">
      {/* LEFT SIDE: CATEGORIES & PRODUCTS (8 Cols) */}
      <div className="lg:col-span-8 space-y-6">
        {/* Category bar */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                selectedCategory === cat 
                  ? 'border-luxury-gold bg-luxury-gold/15 text-luxury-gold shadow-gold-glow' 
                  : 'border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProducts.map((p) => {
            const currentSpice = spiceLevels[p.id] || p.spiceLevel;
            return (
              <div 
                key={p.id}
                className="glass rounded-2xl overflow-hidden hover:shadow-gold-glow border border-luxury-gold/10 hover:border-luxury-gold/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Card top background */}
                  <div className="relative h-48 bg-zinc-950 overflow-hidden">
                    <img 
                      src={p.image} 
                      alt={p.name} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
                    <button 
                      onClick={() => setInfoProduct(p)}
                      className="absolute top-3 right-3 p-2 rounded-full bg-black/60 hover:bg-black/90 text-luxury-gold border border-luxury-gold/20 transition-all"
                      title="Nutrition & Ingredients"
                    >
                      <Info className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Card details */}
                  <div className="p-5 space-y-4">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-serif font-bold text-lg text-white group-hover:text-luxury-gold transition-colors leading-tight">
                          {p.name}
                        </h3>
                        <div className="text-right shrink-0">
                          {p.discountPrice ? (
                            <>
                              <div className="text-lg font-extrabold text-luxury-gold">{getPriceSymbol()}{getPriceVal(p.discountPrice)}</div>
                              <div className="text-xs text-zinc-500 line-through">{getPriceSymbol()}{getPriceVal(p.price)}</div>
                            </>
                          ) : (
                            <div className="text-lg font-extrabold text-luxury-gold">{getPriceSymbol()}{getPriceVal(p.price)}</div>
                          )}
                        </div>
                      </div>
                      <p className="text-[10px] text-luxury-gold font-semibold italic mt-1">{p.urduName}</p>
                      <p className="text-zinc-400 text-xs mt-2 line-clamp-2">{p.description}</p>
                    </div>

                    {/* Customize Spice Level */}
                    {p.category !== 'Desserts' && p.category !== 'Drinks' && (
                      <div className="space-y-1.5">
                        <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">Customize Spice Level:</span>
                        <div className="grid grid-cols-5 gap-1">
                          {['Mild', 'Medium', 'Hot', 'Karachi Style', 'Nuclear'].map((lvl) => (
                            <button
                              key={lvl}
                              type="button"
                              onClick={() => setSpiceLevels({ ...spiceLevels, [p.id]: lvl })}
                              className={`py-1 rounded text-[8px] font-bold border transition-all ${
                                currentSpice === lvl
                                  ? 'border-luxury-gold bg-luxury-gold/10 text-luxury-gold shadow-sm'
                                  : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white'
                              }`}
                            >
                              {lvl === 'Karachi Style' ? 'Karachi' : lvl}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card footer CTA */}
                <div className="px-5 pb-5 pt-2 flex gap-2">
                  <button 
                    onClick={() => addToCart(p)}
                    className="flex-1 py-2.5 rounded-xl bg-luxury-gold hover:bg-luxury-goldDark text-luxury-black font-extrabold text-xs uppercase tracking-widest transition-all hover:scale-[1.02] shadow-gold-glow flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add To Cart
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT SIDE: CART LEDGER & CHECKOUT (4 Cols) */}
      <div className="lg:col-span-4">
        <div className="glass-premium rounded-2xl p-6 border border-luxury-gold/25 shadow-gold-glow sticky top-24 space-y-6">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
            <h3 className="font-serif font-bold text-xl text-luxury-gold flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-luxury-gold" />
              <span>Royal Cart</span>
            </h3>
            <span className="bg-luxury-gold/15 text-luxury-gold border border-luxury-gold/30 px-2 py-0.5 rounded-full text-xs font-bold">
              {cart.reduce((a, b) => a + b.quantity, 0)} items
            </span>
          </div>

          {checkoutStep === 'cart' && (
            <>
              {cart.length === 0 ? (
                <div className="py-12 text-center text-zinc-500 space-y-2">
                  <ShoppingCart className="w-10 h-10 mx-auto text-zinc-700 animate-pulse" />
                  <p className="text-sm">Your royal basket is empty.</p>
                  <p className="text-xs text-zinc-600">Select items to begin dining.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Cart list */}
                  <div className="max-h-[300px] overflow-y-auto space-y-3 pr-1">
                    {cart.map((item, idx) => {
                      const price = item.product.discountPrice || item.product.price;
                      return (
                        <div key={idx} className="flex justify-between items-start gap-2 bg-zinc-900/50 border border-zinc-800/80 p-3 rounded-xl">
                          <div className="space-y-1">
                            <h4 className="text-xs font-bold text-white line-clamp-1">{item.product.name}</h4>
                            <div className="flex items-center gap-2">
                              <span className="text-[9px] bg-luxury-orange/15 text-luxury-orange border border-luxury-orange/30 px-1.5 py-0.5 rounded">
                                {item.selectedSpice}
                              </span>
                            </div>
                            <span className="text-xs font-extrabold text-luxury-gold">
                              {getPriceSymbol()}{getPriceVal(price)}
                            </span>
                          </div>
                          
                          <div className="flex items-center gap-2.5 shrink-0">
                            <div className="flex items-center border border-zinc-700 rounded-lg overflow-hidden bg-black">
                              <button 
                                onClick={() => updateQty(item.product, item.selectedSpice, -1)}
                                className="p-1 hover:bg-zinc-800 text-zinc-400"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2 text-xs font-bold">{item.quantity}</span>
                              <button 
                                onClick={() => updateQty(item.product, item.selectedSpice, 1)}
                                className="p-1 hover:bg-zinc-800 text-zinc-400"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <button 
                              onClick={() => updateQty(item.product, item.selectedSpice, -item.quantity)}
                              className="text-zinc-600 hover:text-red-400 p-1 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Vouchers/Promo coupon */}
                  <div className="pt-2 border-t border-zinc-800/80 space-y-2">
                    <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">Royal Voucher:</span>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <input 
                          type="text" 
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          placeholder="e.g. GOLD500"
                          className="w-full bg-zinc-900 border border-zinc-800 text-xs px-3 py-2 rounded-xl text-white focus:outline-none focus:border-luxury-gold/50 pl-7"
                        />
                        <Ticket className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-2.5" />
                      </div>
                      <button 
                        onClick={applyCoupon}
                        className="bg-luxury-gold hover:bg-luxury-goldDark text-luxury-black text-xs font-bold px-3 py-2 rounded-xl transition-all"
                      >
                        Apply
                      </button>
                    </div>
                    {couponStatus && (
                      <p className={`text-[10px] font-semibold ${couponStatus.includes('applied') ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {couponStatus}
                      </p>
                    )}
                  </div>

                  {/* Ledger math */}
                  <div className="space-y-1.5 pt-2 border-t border-zinc-800/80 text-xs text-zinc-400">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>{getPriceSymbol()}{getPriceVal(getSubtotal())}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-400 font-bold">
                        <span>Discount Voucher</span>
                        <span>-{getPriceSymbol()}{getPriceVal(discountAmount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Tax (13% GST)</span>
                      <span>{getPriceSymbol()}{getPriceVal(Math.round(getSubtotal() * 0.13))}</span>
                    </div>
                    <div className="flex justify-between text-white font-extrabold text-sm pt-2 border-t border-zinc-800">
                      <span>Total Invoice</span>
                      <span className="text-luxury-gold">{getPriceSymbol()}{getPriceVal(getTotal() + Math.round(getSubtotal() * 0.13))}</span>
                    </div>
                  </div>

                  {/* Move to checkout */}
                  <button 
                    onClick={() => setCheckoutStep('checkout')}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-luxury-gold to-luxury-goldDark text-luxury-black font-extrabold text-xs uppercase tracking-widest transition-all hover:scale-[1.02] shadow-gold-glow flex items-center justify-center gap-1.5"
                  >
                    Proceed to Dining Desk
                  </button>
                </div>
              )}
            </>
          )}

          {checkoutStep === 'checkout' && (
            <form onSubmit={handlePlaceOrder} className="space-y-4 text-xs">
              <div className="space-y-2.5">
                <label className="block text-zinc-400 font-semibold uppercase tracking-wider">Customer Full Name:</label>
                <input 
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Kamran Mughal"
                  className="w-full bg-zinc-900 border border-zinc-800 text-sm px-3.5 py-2.5 rounded-xl text-white focus:outline-none focus:border-luxury-gold/50"
                />
              </div>

              <div className="space-y-2.5">
                <label className="block text-zinc-400 font-semibold uppercase tracking-wider">Dining Option:</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryType('Delivery')}
                    className={`py-2 rounded-xl font-bold border transition-all text-center ${
                      deliveryType === 'Delivery'
                        ? 'border-luxury-gold bg-luxury-gold/10 text-luxury-gold'
                        : 'border-zinc-800 bg-zinc-900 text-zinc-400'
                    }`}
                  >
                    🚚 Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryType('Pickup')}
                    className={`py-2 rounded-xl font-bold border transition-all text-center ${
                      deliveryType === 'Pickup'
                        ? 'border-luxury-gold bg-luxury-gold/10 text-luxury-gold'
                        : 'border-zinc-800 bg-zinc-900 text-zinc-400'
                    }`}
                  >
                    👜 Restaurant Takeout
                  </button>
                </div>
              </div>

              {deliveryType === 'Delivery' && (
                <div className="space-y-2.5">
                  <label className="block text-zinc-400 font-semibold uppercase tracking-wider">Delivery Address:</label>
                  <textarea 
                    required
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="House Number, Street Name, DHA Phase 6, Karachi"
                    className="w-full bg-zinc-900 border border-zinc-800 text-sm px-3.5 py-2.5 rounded-xl text-white focus:outline-none focus:border-luxury-gold/50 h-20 resize-none"
                  />
                </div>
              )}

              <div className="space-y-2.5">
                <label className="block text-zinc-400 font-semibold uppercase tracking-wider">Payment System Gateway:</label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 text-sm px-3.5 py-2.5 rounded-xl text-white focus:outline-none focus:border-luxury-gold/50 cursor-pointer"
                >
                  <option value="Cash On Delivery">Cash On Delivery (COD)</option>
                  <option value="Easypaisa">Easypaisa Mobile Wallet</option>
                  <option value="JazzCash">JazzCash Mobile Wallet</option>
                  <option value="Stripe Credit Card">Stripe Payment Gateway</option>
                  <option value="PayPal Wallet">PayPal International</option>
                </select>
              </div>

              <div className="flex gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('cart')}
                  className="flex-1 py-3 rounded-xl border border-zinc-800 hover:border-zinc-700 text-zinc-400 font-bold text-center transition-all"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-[2] py-3 rounded-xl bg-gradient-to-r from-luxury-gold to-luxury-goldDark text-luxury-black font-extrabold text-center uppercase tracking-widest transition-all hover:scale-[1.02] shadow-gold-glow"
                >
                  Confirm Order
                </button>
              </div>
            </form>
          )}

          {checkoutStep === 'success' && (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500 rounded-full flex items-center justify-center mx-auto text-emerald-400 animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif font-bold text-lg text-white">Order Confirmed!</h4>
                <p className="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase">Order Code: {createdOrderCode}</p>
              </div>
              <p className="text-zinc-400 text-xs px-2 leading-relaxed">
                Your order has been cast into the copper deigs! Head over to the <strong className="text-luxury-gold">Kitchen KDS</strong> tab to watch cooking timers and status updates in real-time.
              </p>
              <button 
                onClick={() => setCheckoutStep('cart')}
                className="px-5 py-2.5 rounded-xl bg-luxury-gold hover:bg-luxury-goldDark text-luxury-black text-xs font-bold uppercase transition-all"
              >
                Place New Order
              </button>
            </div>
          )}
        </div>
      </div>

      {/* POPUP MODAL: NUTRITION & ALLERGENS INFO */}
      {infoProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4">
          <div className="glass-premium rounded-2xl max-w-lg w-full border border-luxury-gold/30 p-6 space-y-6 relative">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-serif font-bold text-xl text-luxury-gold">{infoProduct.name}</h3>
                <p className="text-xs text-zinc-500 mt-0.5">{infoProduct.urduName}</p>
              </div>
              <button 
                onClick={() => setInfoProduct(null)}
                className="p-1 rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Ingredients */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase text-zinc-400 tracking-wider">Noble Ingredients:</h4>
              <div className="flex flex-wrap gap-1.5">
                {infoProduct.ingredients.map((ing, i) => (
                  <span key={i} className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-850 text-zinc-300 text-[11px]">
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Nutrition Facts Table */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase text-zinc-400 tracking-wider">Nutrition Information:</h4>
              <div className="grid grid-cols-4 gap-2 text-center text-xs">
                <div className="bg-zinc-900 border border-zinc-800/80 p-2 rounded-lg">
                  <div className="text-[10px] text-zinc-500 uppercase">Calories</div>
                  <div className="font-bold text-luxury-gold text-sm">{infoProduct.nutrition.calories} kcal</div>
                </div>
                <div className="bg-zinc-900 border border-zinc-800/80 p-2 rounded-lg">
                  <div className="text-[10px] text-zinc-500 uppercase">Protein</div>
                  <div className="font-bold text-white text-sm">{infoProduct.nutrition.protein}</div>
                </div>
                <div className="bg-zinc-900 border border-zinc-800/80 p-2 rounded-lg">
                  <div className="text-[10px] text-zinc-500 uppercase">Carbs</div>
                  <div className="font-bold text-white text-sm">{infoProduct.nutrition.carbs}</div>
                </div>
                <div className="bg-zinc-900 border border-zinc-800/80 p-2 rounded-lg">
                  <div className="text-[10px] text-zinc-500 uppercase">Fat</div>
                  <div className="font-bold text-white text-sm">{infoProduct.nutrition.fat}</div>
                </div>
              </div>
            </div>

            {/* Allergens warning */}
            {infoProduct.allergens.length > 0 && (
              <div className="p-3 bg-rose-950/20 border border-rose-800/30 rounded-xl text-rose-300 flex items-start gap-2.5 text-xs">
                <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold uppercase tracking-wider text-[10px] block">Allergen Notice:</span>
                  <span>Contains {infoProduct.allergens.join(', ')}. Discretion advised for sensitive diners.</span>
                </div>
              </div>
            )}

            <div className="text-right pt-2">
              <button 
                onClick={() => setInfoProduct(null)}
                className="px-5 py-2 rounded-xl bg-luxury-gold hover:bg-luxury-goldDark text-luxury-black font-bold text-xs uppercase"
              >
                Dine Closely
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
