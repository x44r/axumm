import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Globe, Phone, MessageCircle } from 'lucide-react';
import { useAppStore } from '@/store';
import { useTranslation } from '@/hooks/useTranslation';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const { language, setLanguage, cartCount, setCartOpen } = useAppStore();
  const { t } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { key: 'home', href: '#home' },
    { key: 'shop', href: '#shop' },
    { key: 'categories', href: '#categories' },
    { key: 'offers', href: '#offers' },
    { key: 'about', href: '#about' },
    { key: 'contact', href: '#contact' }
  ];

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'am' : 'en');
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="fixed top-0 w-full z-50 bg-[#7CB342] text-white py-2 overflow-hidden">
        <div className="animate-scroll-left whitespace-nowrap">
          <span className="inline-block px-8">🚚 Free delivery over $50</span>
          <span className="inline-block px-8">✨ Fresh daily arrivals</span>
          <span className="inline-block px-8">🕒 Same-day delivery available</span>
          <span className="inline-block px-8">🚚 Free delivery over $50</span>
          <span className="inline-block px-8">✨ Fresh daily arrivals</span>
          <span className="inline-block px-8">🕒 Same-day delivery available</span>
        </div>
      </div>
      
      <nav className={`fixed top-10 w-full z-40 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-lg shadow-lg py-3' : 'bg-white/80 backdrop-blur-sm py-4'
      }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">G</span>
            </div>
            <div>
              <h1 className="font-bold text-lg text-gray-900">GreenLight</h1>
              <p className="text-xs text-gray-600">Mini Market</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map(item => (
              <a
                key={item.key}
                href={item.href}
                className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
              >
                {t(item.key)}
              </a>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-1 px-3 py-2 rounded-lg bg-white/80 hover:bg-white transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">{language.toUpperCase()}</span>
            </button>

            {/* Cart */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-700"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 glass rounded-2xl p-4 animate-slide-up">
            <div className="flex flex-col space-y-4">
              {navItems.map(item => (
                <a
                  key={item.key}
                  href={item.href}
                  className="text-gray-700 hover:text-primary-600 transition-colors font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t(item.key)}
                </a>
              ))}
              
              {/* Mobile Contact Buttons */}
              <div className="flex space-x-2 pt-4 border-t border-gray-200">
                <a
                  href="https://wa.me/1234567890"
                  className="flex-1 bg-green-500 text-white py-2 px-4 rounded-lg flex items-center justify-center space-x-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="tel:+1234567890"
                  className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-lg flex items-center justify-center space-x-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>{t('contact')}</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
    </>
  );
};

export default Navbar;