export interface Product {
  id: string;
  name: string;
  urduName: string;
  description: string;
  category: string;
  price: number;
  discountPrice?: number;
  ingredients: string[];
  nutrition: {
    calories: number;
    protein: string;
    carbs: string;
    fat: string;
  };
  spiceLevel: 'Mild' | 'Medium' | 'Hot' | 'Karachi Style' | 'Nuclear';
  allergens: string[];
  image: string;
  popularityScore: number;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSpice: string;
  customNotes?: string;
}

export interface KDSOrder {
  id: string;
  customerName: string;
  items: { name: string; qty: number; spice: string }[];
  status: 'Received' | 'Cooking' | 'Packing' | 'Ready' | 'Dispatched';
  createdAt: string;
  timer: number; // minutes remaining
  totalPrice: number;
  deliveryType: 'Delivery' | 'Pickup';
}

export interface Table {
  id: string;
  name: string;
  capacity: number;
  status: 'available' | 'booked' | 'selected';
}

export interface BrandConfig {
  restaurantName: string;
  tagline: string;
  primaryColor: string; // Gold or custom
  currency: string; // PKR, USD, AED
  whatsappNumber: string;
  language: 'English' | 'Urdu' | 'Arabic';
  logoText: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  stock: number;
  unit: string;
  threshold: number;
}
