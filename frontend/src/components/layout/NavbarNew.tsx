import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Search, User, Gift } from 'lucide-react';
import { useAppStore } from '@/store';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  
  const { cartCount, setCartOpen } = useAppStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Promotional Banner */}
      <div className="fixed top-0 w-full z-50 bg-[#7CB342] text-white py-2.5 overflow-hidden">
        <div className="animate-scroll-left whitespace-nowrap text-sm font-medium">
          <span className="inline-block px-8">🎉 Free Delivery on Orders Over $50</span>
          <span className="inline-block px-8">⏰ Order by 2 PM for Same-Day Delivery</span>
          <span className="inline-block px-8">🌟 New: Organic Selection Now Available</span>
          <span className="inline-block px-8">🎉 Free Delivery on Orders Over $50</span>
          <span className="inline-block px-8">⏰ Order by 2 PM for Same-Day Delivery</span>
        </div>
      </div>
      
      {/* Main Header */}
      <motion.nav 
        animate={{ 
          height: isScrolled ? '72px' : '80px',
          boxShadow: isScrolled ? '0 4px 12px rgba(0,0,0,0.1)' : '0 1px 0 rgba(0,0,0,0.05)'
        }}
        transition={{ duration: 0.2 }}
        className="fixed top-10 w-full z-40 bg-gradient-to-br from-[#FFF8F0] to-[#FFE0B2] backdrop-blur-lg border-b border-[#FFE0B2]"
      >
        <div className="container mx-auto px-4 h-full">
          <div className="flex items-center justify-between h-full">
            
            {/* Left: Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#7CB342] to-[#689F38] rounded-2xl flex items-center justify-center shadow-lg">
                <ShoppingCart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-[#2C2C2C] leading-tight">Nesu Market</h1>
                <p className="hidden md:block text-xs text-gray-500 font-medium">Fresh Daily</p>
              </div>
            </div>

            {/* Center: Search Bar */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-12">
              <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search for products..."
                  className="w-full pl-12 pr-4 py-3 border border-[#E5E5E5] bg-white text-gray-900 rounded-full focus:border-[#7CB342] focus:ring-2 focus:ring-[#7CB342]/20 outline-none text-sm placeholder:text-gray-400 transition-all shadow-sm"
                />
              </div>
            </div>

            {/* Right: User Actions */}
            <div className="flex items-center space-x-4">
              
              {/* Mobile Search Toggle */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowMobileSearch(!showMobileSearch)}
                className="md:hidden p-2.5 bg-white/80 rounded-full text-gray-700 hover:bg-white transition-colors"
              >
                <Search className="w-5 h-5" />
              </motion.button>

              {/* Account - Desktop Only (Subtle) */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden lg:flex items-center space-x-2 px-4 py-2.5 text-gray-700 hover:text-[#7CB342] rounded-full hover:bg-white/60 transition-all font-medium"
              >
                <User className="w-5 h-5" />
                <span>Account</span>
              </motion.button>

              {/* Gift Card - Desktop Only (Shiny Icon) */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden lg:flex items-center space-x-2 px-4 py-2.5 text-gray-700 hover:text-[#FF9800] rounded-full hover:bg-white/60 transition-all font-medium"
              >
                <motion.div
                  animate={{ 
                    rotate: [0, 10, -10, 10, 0],
                    scale: [1, 1.1, 1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="relative"
                >
                  <Gift className="w-5 h-5 text-[#FF9800]" />
                  <motion.div
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="absolute inset-0 bg-[#FF9800] blur-md opacity-50"
                  />
                </motion.div>
                <span>Gift Card</span>
              </motion.button>

              {/* Cart - Main CTA */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCartOpen(true)}
                className="relative flex items-center space-x-2 bg-gradient-to-r from-[#7CB342] to-[#689F38] text-white px-6 md:px-8 py-3 md:py-3.5 rounded-full hover:shadow-xl transition-all font-semibold text-base shadow-lg"
              >
                <ShoppingCart className="w-5 h-5 md:w-6 md:h-6" />
                <span>Cart</span>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 bg-[#FF9800] text-white text-xs rounded-full w-7 h-7 flex items-center justify-center font-bold shadow-lg ring-2 ring-white"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </motion.button>

              {/* Mobile Menu Toggle */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 text-gray-700"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Search Overlay */}
        <AnimatePresence>
          {showMobileSearch && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden bg-gradient-to-br from-[#FFF8F0] to-[#FFE0B2] border-t border-[#FFE0B2]"
            >
              <div className="container mx-auto px-4 py-4">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    autoFocus
                    className="w-full pl-12 pr-4 py-3 border border-[#FFE0B2] bg-white/80 text-gray-900 rounded-full focus:border-[#7CB342] focus:ring-2 focus:ring-[#7CB342]/20 outline-none placeholder:text-gray-500"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-gradient-to-br from-[#FFF8F0] to-[#FFE0B2] border-t border-[#FFE0B2]"
            >
              <div className="container mx-auto px-4 py-4 space-y-2">
                <button className="flex items-center space-x-3 w-full py-3 text-gray-700 hover:text-[#7CB342] font-medium transition-colors">
                  <User className="w-5 h-5" />
                  <span>My Account</span>
                </button>
                <button className="flex items-center space-x-3 w-full py-3 text-gray-700 hover:text-[#FF9800] font-medium transition-colors">
                  <Gift className="w-5 h-5" />
                  <span>Gift Cards</span>
                </button>
                <div className="border-t border-[#FFE0B2] my-2"></div>
                <a href="#shop" className="block py-3 text-gray-700 hover:text-[#7CB342] font-medium transition-colors">Categories</a>
                <a href="#deals" className="block py-3 text-gray-700 hover:text-[#7CB342] font-medium transition-colors">Deals</a>
                <a href="#produce" className="block py-3 text-gray-700 hover:text-[#7CB342] font-medium transition-colors">Fresh Produce</a>
                <a href="#shop" className="block py-3 text-gray-700 hover:text-[#7CB342] font-medium transition-colors">All Products</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;
