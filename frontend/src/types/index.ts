export type Language = 'en' | 'am';

export interface Product {
  id: string;
  name: { en: string; am: string };
  price: number;
  image: string;
  category: string;
  stock: number;
  isOffer?: boolean;
  offerPrice?: number;
  isNew?: boolean;
  isOrganic?: boolean;
  description?: { en: string; am: string };
  // Artifact-specific fields
  origin?: string;
  age?: string;
  material?: string;
  condition?: 'Excellent' | 'Good' | 'Fair' | 'Restored';
  story?: string;
  region?: string;
  isSample?: boolean;
}

export interface Category {
  id: string;
  name: {
    en: string;
    am: string;
  };
  icon: string;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  customerInfo: {
    name: string;
    phone: string;
    address: string;
    contactMethod: 'whatsapp' | 'phone' | 'email';
  };
  total: number;
  status: 'new' | 'processing' | 'completed' | 'cancelled';
  createdAt: Date;
}

export interface Translation {
  [key: string]: {
    en: string;
    am: string;
  };
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: {
    en: string;
    am: string;
  };
  date: string;
}