import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Language, Product, CartItem, Order } from '@/types';

interface AppState {
  language: Language;
  setLanguage: (lang: Language) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  updateCartTotals: () => void;
  cartTotal: number;
  cartCount: number;
  
  // UI State
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  
  // Search & Filters
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  
  // Orders
  orders: Order[];
  addOrder: (order: Order) => void;
  
  // Order History
  orderHistory: Array<{
    id: string;
    orderNumber: string;
    items: CartItem[];
    total: number;
    date: Date;
    status: 'pending' | 'confirmed' | 'delivered';
  }>;
  addToHistory: (order: {
    orderNumber: string;
    items: CartItem[];
    total: number;
  }) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      language: 'en',
      setLanguage: (lang) => {
        set({ language: lang });
        document.documentElement.lang = lang;
      },
      darkMode: false,
      toggleDarkMode: () => {
        const next = !get().darkMode;
        set({ darkMode: next });
        document.documentElement.classList.toggle('dark', next);
      },
      
      // Cart
      cart: [],
      addToCart: (product, quantity = 1) => {
        const cart = get().cart;
        const existingItem = cart.find(item => item.product.id === product.id);
        
        if (existingItem) {
          set({
            cart: cart.map(item =>
              item.product.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          });
        } else {
          set({ cart: [...cart, { product, quantity }] });
        }
        get().updateCartTotals();
      },
      
      removeFromCart: (productId) => {
        set({ cart: get().cart.filter(item => item.product.id !== productId) });
        get().updateCartTotals();
      },
      
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }
        
        set({
          cart: get().cart.map(item =>
            item.product.id === productId
              ? { ...item, quantity }
              : item
          )
        });
        get().updateCartTotals();
      },
      
      clearCart: () => {
        set({ cart: [], cartTotal: 0, cartCount: 0 });
      },
      
      cartTotal: 0,
      cartCount: 0,
      
      updateCartTotals: () => {
        const cart = get().cart;
        const total = cart.reduce((sum, item) => {
          const price = item.product.isOffer && item.product.offerPrice 
            ? item.product.offerPrice 
            : item.product.price;
          return sum + (price * item.quantity);
        }, 0);
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        set({ cartTotal: total, cartCount: count });
      },
      
      // UI State
      isCartOpen: false,
      setCartOpen: (open) => set({ isCartOpen: open }),
      
      // Search & Filters
      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),
      selectedCategory: '',
      setSelectedCategory: (category) => set({ selectedCategory: category }),
      
      // Orders
      orders: [],
      addOrder: (order) => set({ orders: [...get().orders, order] }),
      
      // Order History
      orderHistory: [],
      addToHistory: (order) => {
        const newHistoryItem = {
          id: Date.now().toString(),
          orderNumber: order.orderNumber,
          items: order.items,
          total: order.total,
          date: new Date(),
          status: 'pending' as const
        };
        set({ orderHistory: [newHistoryItem, ...get().orderHistory].slice(0, 10) }); // Keep last 10 orders
      },
    }),
    {
      name: 'axum-gallery-store',
      partialize: (state) => ({ language: state.language, darkMode: state.darkMode }),
      onRehydrateStorage: () => (state) => {
        if (state?.darkMode) document.documentElement.classList.add('dark');
      },
    }
  )
);