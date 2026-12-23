import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const HeroSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1920&q=80',
      headline: 'FRESH FROM FARM TO TABLE',
      subheadline: 'Locally sourced produce delivered daily',
      buttonText: 'Shop Fresh Produce',
      buttonColor: 'bg-[#7CB342] hover:bg-[#689F38]'
    },
    {
      image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=1920&q=80',
      headline: 'WEEKLY SPECIALS - SAVE UP TO 40%',
      subheadline: 'New deals every Monday',
      buttonText: 'View All Deals',
      buttonColor: 'bg-[#FF9800] hover:bg-[#F57C00]'
    },
    {
      image: 'https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?w=1920&q=80',
      headline: 'SAME-DAY DELIVERY AVAILABLE',
      subheadline: 'Order by 2 PM for delivery today',
      buttonText: 'Start Shopping',
      buttonColor: 'bg-[#7CB342] hover:bg-[#689F38]'
    },
    {
      image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1920&q=80',
      headline: 'ORGANIC & LOCALLY SOURCED',
      subheadline: 'Quality you can taste, values you can trust',
      buttonText: 'Explore Organic',
      buttonColor: 'bg-[#FF7043] hover:bg-[#F4511E]'
    }
  ];

  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isPaused, slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section 
      className="relative w-full h-[85vh] overflow-hidden mt-24 mb-16"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <motion.img
              src={slides[currentSlide].image}
              alt={slides[currentSlide].headline}
              className="w-full h-full object-cover"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 5 }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-transparent"></div>
          </div>

          {/* Content */}
          <div className="relative h-full flex items-center justify-center px-4">
            <div className="text-center max-w-[90%] md:max-w-[50%] bg-black/20 backdrop-blur-sm rounded-3xl p-8 md:p-12">
              <motion.h2
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-3xl md:text-5xl font-bold text-white mb-4 uppercase"
                style={{ fontFamily: 'Caprasimo, cursive' }}
              >
                {slides[currentSlide].headline}
              </motion.h2>
              <motion.p
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-base md:text-xl text-white/90 mb-6"
              >
                {slides[currentSlide].subheadline}
              </motion.p>
              <motion.a
                initial={{ y: 30, opacity: 0, scale: 0.9 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#shop"
                className={`inline-block ${slides[currentSlide].buttonColor} text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-2xl`}
              >
                {slides[currentSlide].buttonText}
              </motion.a>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows (Desktop Only) - Hidden */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={prevSlide}
        className="hidden absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white rounded-full items-center justify-center shadow-lg transition-all z-10"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 text-gray-800" />
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={nextSlide}
        className="hidden absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white rounded-full items-center justify-center shadow-lg transition-all z-10"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 text-gray-800" />
      </motion.button>

      {/* Dot Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3 z-10">
        {slides.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => goToSlide(index)}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            className={`h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-white w-8'
                : 'bg-white/50 hover:bg-white/75 w-3'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
