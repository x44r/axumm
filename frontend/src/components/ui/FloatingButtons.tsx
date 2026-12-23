import React from 'react';
import { MessageCircle, Phone, ShoppingCart } from 'lucide-react';
import { useAppStore } from '@/store';

const FloatingButtons: React.FC = () => {
  const { setCartOpen, cartCount } = useAppStore();

  const handleWhatsApp = () => {
    const message = encodeURIComponent("Hello! I want to place an order from GreenLight Mini Market.");
    window.open(`https://wa.me/1234567890?text=${message}`, '_blank');
  };

  const handleCall = () => {
    window.open('tel:+1234567890', '_self');
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col space-y-3 z-40">
      {/* WhatsApp Button */}
      <button
        onClick={handleWhatsApp}
        className="w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 animate-pulse"
        title="Order via WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {/* Cart Button */}
      <button
        onClick={() => setCartOpen(true)}
        className="relative w-14 h-14 bg-primary-500 hover:bg-primary-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
        title="View Cart"
      >
        <ShoppingCart className="w-6 h-6" />
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold animate-bounce">
            {cartCount}
          </span>
        )}
      </button>

      {/* Call Button - Mobile Only */}
      <button
        onClick={handleCall}
        className="md:hidden w-14 h-14 bg-blue-500 hover:bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
        title="Call Us"
      >
        <Phone className="w-6 h-6" />
      </button>
    </div>
  );
};

export default FloatingButtons;