import type { Product, KDSOrder, Table, InventoryItem } from './types';

export const mockProducts: Product[] = [
  {
    id: 'b1',
    name: 'Luxury Gold Nalli Mutton Biryani',
    urduName: 'لگژری گولڈ نلی مٹن بریانی',
    description: 'Saffron-infused premium Basmati rice layered with slow-cooked baby goat shank (Nalli), enriched with 24k edible gold dust, tandoori spices, and fresh herbs. Prepared fresh in traditional copper deigs.',
    category: 'Biryani',
    price: 2450,
    discountPrice: 2199,
    ingredients: ['Basmati Rice', 'Mutton Shank (Nalli)', 'Saffron', 'Pure Desi Ghee', 'Special Garam Masala', 'Yogurt', 'Edible Gold Dust'],
    nutrition: { calories: 840, protein: '48g', carbs: '92g', fat: '32g' },
    spiceLevel: 'Karachi Style',
    allergens: ['Lactose'],
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
    popularityScore: 98,
    inStock: true
  },
  {
    id: 'b2',
    name: 'Karachi Special Chicken Biryani',
    urduName: 'کراچی اسپیشل چکن بریانی',
    description: 'The authentic flavor of Karachi. Spicy, fragrant Basmati rice cooked with tender marinated chicken, golden potatoes, dried plums, and signature yellow spices.',
    category: 'Biryani',
    price: 950,
    discountPrice: 850,
    ingredients: ['Basmati Rice', 'Marinated Chicken', 'Potatoes', 'Aloo Bukhara (Plums)', 'Karachi Biryani Masala'],
    nutrition: { calories: 680, protein: '38g', carbs: '84g', fat: '20g' },
    spiceLevel: 'Hot',
    allergens: [],
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=80',
    popularityScore: 95,
    inStock: true
  },
  {
    id: 'b3',
    name: 'Shahi Beef Nalli Biryani',
    urduName: 'شاہی بیف نلی بریانی',
    description: 'Overnight slow-cooked bone-marrow-infused beef shank served atop a bed of fiery steam-cooked rice, garnished with caramelized onions and fresh mint.',
    category: 'Biryani',
    price: 1850,
    ingredients: ['Basmati Rice', 'Beef Shank', 'Bone Marrow', 'Caramelized Onions', 'Coriander', 'Lemon Juice'],
    nutrition: { calories: 920, protein: '55g', carbs: '88g', fat: '42g' },
    spiceLevel: 'Karachi Style',
    allergens: [],
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80',
    popularityScore: 92,
    inStock: true
  },
  {
    id: 'bbq1',
    name: 'Premium Tandoori BBQ Platter',
    urduName: 'پریمیم تندوری باربی کیو پلیٹر',
    description: 'A masterclass combination of Reshmi Kabab, Beef Seekh Kabab, Chicken Tikka Boti, and Malai Tikka, served on a sizzling hot plate with garlic naan and green chutney.',
    category: 'BBQ',
    price: 2999,
    discountPrice: 2699,
    ingredients: ['Beef Seekh Kabab', 'Chicken Reshmi Kabab', 'Malai Boti', 'Tandoori Tikka', 'Garlic Naan', 'Mint Chutney'],
    nutrition: { calories: 1200, protein: '88g', carbs: '45g', fat: '62g' },
    spiceLevel: 'Hot',
    allergens: ['Gluten', 'Lactose'],
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=80',
    popularityScore: 97,
    inStock: true
  },
  {
    id: 'k1',
    name: 'Desi Ghee Koyla Chicken Karahi',
    urduName: 'دیسی گھی کوئلہ چکن کڑاہی',
    description: 'Tender chicken pieces cooked in a wok with fresh tomatoes, ginger, green chilies, and pure Desi Ghee, finished with charcoal smoke for that rustic street-side flavor.',
    category: 'Karahi',
    price: 1550,
    ingredients: ['Chicken Boti', 'Fresh Tomatoes', 'Desi Ghee', 'Ginger & Garlic', 'Green Chilies', 'Charcoal Smoke'],
    nutrition: { calories: 750, protein: '46g', carbs: '12g', fat: '55g' },
    spiceLevel: 'Hot',
    allergens: ['Lactose'],
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=800&auto=format&fit=crop&q=80',
    popularityScore: 89,
    inStock: true
  },
  {
    id: 'd1',
    name: 'Zafrani Kheer Shahi Deig',
    urduName: 'زعفرانی کھیر شاہی دیگ',
    description: 'Traditional slow-reduced milk pudding infused with Persian saffron, green cardamom, and loaded with almonds, pistachios, and silver leaf (Warq).',
    category: 'Desserts',
    price: 450,
    ingredients: ['Reduced Milk', 'Basmati Rice Kernels', 'Saffron', 'Cardamom', 'Silver Leaf', 'Almonds', 'Pistachios'],
    nutrition: { calories: 350, protein: '8g', carbs: '48g', fat: '14g' },
    spiceLevel: 'Mild',
    allergens: ['Lactose', 'Nuts'],
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=800&auto=format&fit=crop&q=80',
    popularityScore: 94,
    inStock: true
  },
  {
    id: 'dr1',
    name: 'Royal Mint Lychee Cooler',
    urduName: 'رائل منٹ لیچی کولر',
    description: 'A refreshing premium mocktail blending fresh garden mint leaves, sweet lychee nectar, lime juice, and carbonated water, served in a gold-rimmed crystal glass.',
    category: 'Drinks',
    price: 350,
    ingredients: ['Lychee Nectar', 'Fresh Mint', 'Lime Juice', 'Soda Water', 'Ice'],
    nutrition: { calories: 120, protein: '0g', carbs: '30g', fat: '0g' },
    spiceLevel: 'Mild',
    allergens: [],
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800&auto=format&fit=crop&q=80',
    popularityScore: 90,
    inStock: true
  }
];

export const initialOrders: KDSOrder[] = [
  {
    id: 'ORD-8942',
    customerName: 'Kamran Mughal',
    items: [
      { name: 'Luxury Gold Nalli Mutton Biryani', qty: 2, spice: 'Karachi Style' },
      { name: 'Royal Mint Lychee Cooler', qty: 2, spice: 'Mild' }
    ],
    status: 'Cooking',
    createdAt: new Date(Date.now() - 15 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    timer: 8,
    totalPrice: 4748,
    deliveryType: 'Delivery'
  },
  {
    id: 'ORD-8943',
    customerName: 'Ayesha Khan',
    items: [
      { name: 'Premium Tandoori BBQ Platter', qty: 1, spice: 'Hot' },
      { name: 'Zafrani Kheer Shahi Deig', qty: 2, spice: 'Mild' }
    ],
    status: 'Received',
    createdAt: new Date(Date.now() - 5 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    timer: 20,
    totalPrice: 3599,
    deliveryType: 'Pickup'
  },
  {
    id: 'ORD-8944',
    customerName: 'Zainab Qureshi',
    items: [
      { name: 'Karachi Special Chicken Biryani', qty: 3, spice: 'Hot' }
    ],
    status: 'Packing',
    createdAt: new Date(Date.now() - 25 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    timer: 2,
    totalPrice: 2550,
    deliveryType: 'Delivery'
  }
];

export const initialTables: Table[] = [
  { id: 'T1', name: 'Royal Table 1 (VIP)', capacity: 4, status: 'available' },
  { id: 'T2', name: 'Royal Table 2 (VIP)', capacity: 6, status: 'booked' },
  { id: 'T3', name: 'Garden Table 3', capacity: 2, status: 'available' },
  { id: 'T4', name: 'Garden Table 4', capacity: 4, status: 'available' },
  { id: 'T5', name: 'Family Lounge 5', capacity: 8, status: 'booked' },
  { id: 'T6', name: 'Family Lounge 6', capacity: 10, status: 'available' },
  { id: 'T7', name: 'Tandoor Courtyard 7', capacity: 4, status: 'available' },
  { id: 'T8', name: 'Tandoor Courtyard 8', capacity: 4, status: 'available' }
];

export const initialInventory: InventoryItem[] = [
  { id: 'i1', name: 'Basmati Rice (Deig Grade)', stock: 450, unit: 'kg', threshold: 100 },
  { id: 'i2', name: 'Prime Mutton Cut', stock: 120, unit: 'kg', threshold: 50 },
  { id: 'i3', name: 'Whole Fresh Chicken', stock: 240, unit: 'kg', threshold: 60 },
  { id: 'i4', name: 'Saffron (Persian Grade A)', stock: 0.8, unit: 'kg', threshold: 0.5 },
  { id: 'i5', name: 'Desi Ghee (Tin)', stock: 15, unit: 'pcs', threshold: 20 },
  { id: 'i6', name: 'Edible Gold Leaf Dust', stock: 45, unit: 'grams', threshold: 10 }
];
