import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';

const HotDeals: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 12,
    minutes: 45,
    seconds: 30
  });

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
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const deals = [
    {
      id: 1,
      name: 'Fresh Organic Bananas',
      image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400',
      originalPrice: 25.00,
      dealPrice: 15.00,
      discount: 40,
      stock: 12,
      totalStock: 50
    },
    {
      id: 2,
      name: 'Premium Greek Yogurt',
      image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400',
      originalPrice: 32.00,
      dealPrice: 19.00,
      discount: 41,
      stock: 8,
      totalStock: 30
    },
    {
      id: 3,
      name: 'Fresh Chocolate Cake',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
      originalPrice: 45.00,
      dealPrice: 27.00,
      discount: 40,
      stock: 5,
      totalStock: 20
    },
    {
      id: 4,
      name: 'Artisan Coffee Beans',
      image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400',
      originalPrice: 35.00,
      dealPrice: 21.00,
      discount: 40,
      stock: 15,
      totalStock: 40
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-[#FFF8F0] to-[#FFE0B2]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block text-6xl mb-4"
          >
            🔥
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Hot Deals This Week
          </h2>
          <p className="text-lg text-[#6B7280] mb-6">Limited time offers - grab them before they're gone!</p>
          
          <div className="inline-flex items-center space-x-6 bg-white/80 backdrop-blur-sm px-8 py-4 rounded-full shadow-lg">
            <span className="text-gray-700 font-semibold">Deals refresh in:</span>
            <div className="flex space-x-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#FF7043]">{timeLeft.days}</div>
                <div className="text-xs text-gray-600">Days</div>
              </div>
              <div className="text-2xl text-gray-400">:</div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#FF7043]">{timeLeft.hours}</div>
                <div className="text-xs text-gray-600">Hours</div>
              </div>
              <div className="text-2xl text-gray-400">:</div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#FF7043]">{timeLeft.minutes}</div>
                <div className="text-xs text-gray-600">Min</div>
              </div>
              <div className="text-2xl text-gray-400">:</div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#FF7043]">{timeLeft.seconds}</div>
                <div className="text-xs text-gray-600">Sec</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {deals.map((deal) => (
            <motion.div
              key={deal.id}
              whileHover={{ y: -4 }}
              className="bg-gradient-to-br from-[#FFFBF5] to-[#FFF4E6] rounded-2xl shadow-lg overflow-hidden flex border border-[#FFE0B2]/30"
            >
              <div className="relative w-48 h-48 flex-shrink-0">
                <img src={deal.image} alt={deal.name} className="w-full h-full object-cover" />
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="absolute top-3 right-3 bg-[#F44336] text-white px-3 py-1 rounded-full text-sm font-bold"
                >
                  -{deal.discount}%
                </motion.div>
                <div className="absolute top-3 left-3 bg-[#FF9800] text-white px-2 py-1 rounded-full text-xs font-bold animate-pulse">
                  HOT
                </div>
              </div>

              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[#2C2C2C] mb-3">{deal.name}</h3>
                  <div className="flex items-center space-x-3 mb-3">
                    <span className="text-3xl font-bold text-[#F44336]">{deal.dealPrice.toFixed(2)} ETB</span>
                    <span className="text-lg text-gray-400 line-through">{deal.originalPrice.toFixed(2)} ETB</span>
                  </div>
                  
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-600">Only {deal.stock} left!</span>
                      <span className="text-[#FF7043] font-semibold">{Math.round((deal.stock / deal.totalStock) * 100)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(deal.stock / deal.totalStock) * 100}%` }}
                        transition={{ duration: 1 }}
                        className="bg-gradient-to-r from-[#FF7043] to-[#F44336] h-2 rounded-full"
                      />
                    </div>
                  </div>
                </div>

                <button className="w-full bg-[#7CB342] hover:bg-[#689F38] text-white py-3 rounded-xl font-semibold flex items-center justify-center space-x-2 transition-colors">
                  <ShoppingCart className="w-5 h-5" />
                  <span>Add to Cart</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HotDeals;
