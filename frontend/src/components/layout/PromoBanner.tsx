import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const PromoBanner: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 32,
    seconds: 0
  });
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        } else {
          setShowCelebration(true);
          clearInterval(timer);
          return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 bg-gradient-to-br from-[#FFF8F0] to-[#FFE0B2]">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Why Shop With Us?
          </h2>
          <p className="text-lg text-gray-700">Unbeatable benefits for our valued customers</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Free Delivery - Most Important */}
          <motion.a
            href="#delivery"
            whileHover={{ y: -8, scale: 1.03 }}
            className="relative rounded-2xl overflow-hidden shadow-xl group h-64"
          >
            <img 
              src="https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=600&q=80" 
              alt="Free Delivery" 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#7CB342]/80 to-[#7CB342]/30"></div>
            <div className="relative h-full flex flex-col items-center justify-center text-center p-8">
              <motion.h4 
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-4xl font-bold text-white mb-2 drop-shadow-lg"
              >
                FREE DELIVERY
              </motion.h4>
              <p className="text-white/90 text-xl font-medium mb-3">On orders over $50</p>
              <motion.div
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm font-bold"
              >
                ⚡ ORDER NOW!
              </motion.div>
            </div>
          </motion.a>

          {/* Same-Day Delivery */}
          <motion.a
            href="#fast"
            whileHover={{ y: -8, scale: 1.03 }}
            className="relative rounded-2xl overflow-hidden shadow-xl group h-64"
          >
            <img 
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80" 
              alt="Fast Delivery" 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#FF9800]/80 to-[#FF9800]/30"></div>
            <div className="relative h-full flex flex-col items-center justify-center text-center p-8">
              <h4 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">SAME-DAY</h4>
              <p className="text-white/90 text-xl font-medium mb-3">Order by 2 PM today</p>
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm font-bold">
                🔥 FAST & FRESH
              </div>
            </div>
          </motion.a>

          {/* 100% Organic */}
          <motion.a
            href="#organic"
            whileHover={{ y: -8, scale: 1.03 }}
            className="relative rounded-2xl overflow-hidden shadow-xl group h-64"
          >
            <img 
              src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=600&q=80" 
              alt="Organic Produce" 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#4CAF50]/80 to-[#4CAF50]/30"></div>
            <div className="relative h-full flex flex-col items-center justify-center text-center p-8">
              <h4 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">100% ORGANIC</h4>
              <p className="text-white/90 text-xl font-medium mb-3">Certified fresh produce</p>
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm font-bold">
                ✓ QUALITY GUARANTEED
              </div>
            </div>
          </motion.a>
        </div>

        {/* Additional Benefits Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="flex flex-col items-center">
              <span className="text-3xl mb-2">💰</span>
              <p className="font-semibold text-gray-800">Best Prices</p>
              <p className="text-sm text-gray-600">Guaranteed</p>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl mb-2">🔒</span>
              <p className="font-semibold text-gray-800">Secure Payment</p>
              <p className="text-sm text-gray-600">100% Safe</p>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl mb-2">⭐</span>
              <p className="font-semibold text-gray-800">Top Rated</p>
              <p className="text-sm text-gray-600">5000+ Reviews</p>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl mb-2">📞</span>
              <p className="font-semibold text-gray-800">24/7 Support</p>
              <p className="text-sm text-gray-600">Always Here</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PromoBanner;
