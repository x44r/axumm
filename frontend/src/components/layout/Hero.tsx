import React from 'react';
import { ShoppingBag, MessageCircle, Sparkles } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';

const Hero: React.FC = () => {
  const { t } = useTranslation();

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent("Hello! I want to place an order from GreenLight Mini Market.");
    window.open(`https://wa.me/1234567890?text=${message}`, '_blank');
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 md:pt-40">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-primary-100">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-10 left-10 w-4 h-4 bg-primary-300 rounded-full animate-pulse"></div>
          <div className="absolute top-32 right-20 w-3 h-3 bg-primary-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-20 left-32 w-2 h-2 bg-primary-200 rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-40 right-10 w-5 h-5 bg-primary-300 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary-200/30 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-primary-300/30 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-40 left-20 w-12 h-12 bg-primary-400/30 rounded-full animate-bounce" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-primary-200/30 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-primary-500" />
            <span className="text-sm font-medium text-gray-700">2026 Smart Shopping Experience</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 animate-slide-up">
            <span className="bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent">
              {t('heroTitle').split('.')[0]}.
            </span>
            <br />
            <span className="text-gray-800 text-3xl md:text-4xl lg:text-5xl">
              {t('heroTitle').split('.').slice(1).join('.')}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.3s' }}>
            Experience the future of neighborhood shopping with our smart ordering system and fresh daily products.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <a
              href="#shop"
              className="btn-primary flex items-center space-x-2 text-lg px-8 py-4 animate-glow"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>{t('shopOnline')}</span>
            </a>
            
            <button
              onClick={handleWhatsAppOrder}
              className="btn-secondary flex items-center space-x-2 text-lg px-8 py-4 hover:bg-green-50 hover:border-green-300"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{t('whatsappOrder')}</span>
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 animate-fade-in" style={{ animationDelay: '0.9s' }}>
            {[
              { key: 'freshDaily', icon: '🌱' },
              { key: 'fairPrices', icon: '💰' },
              { key: 'cleanStore', icon: '✨' },
              { key: 'fastService', icon: '⚡' }
            ].map((item) => (
              <div key={item.key} className="text-center">
                <div className="text-3xl mb-2">{item.icon}</div>
                <p className="text-sm font-medium text-gray-700">{t(item.key)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;