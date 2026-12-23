import React from 'react';
import { useTranslation } from '@/hooks/useTranslation';

const CircularCategories: React.FC = () => {
  const { t } = useTranslation();

  const categories = [
    { key: 'new', icon: '✨', color: 'from-yellow-400 to-orange-500' },
    { key: 'fruits', icon: '🍎', color: 'from-red-400 to-pink-500' },
    { key: 'vegetables', icon: '🥬', color: 'from-green-400 to-emerald-500' },
    { key: 'dairy', icon: '🥛', color: 'from-blue-400 to-cyan-500' },
    { key: 'bakery', icon: '🍞', color: 'from-amber-400 to-yellow-500' },
    { key: 'beverages', icon: '🥤', color: 'from-purple-400 to-pink-500' }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white to-green-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
          {categories.map((category) => (
            <a
              key={category.key}
              href={`#${category.key}`}
              className="group flex flex-col items-center"
            >
              <div className={`w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br ${category.color} flex items-center justify-center text-3xl md:text-4xl shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-2xl group-hover:rotate-6`}>
                {category.icon}
              </div>
              <span className="mt-3 text-sm md:text-base font-semibold text-gray-700 group-hover:text-green-600 transition-colors">
                {t(category.key)}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CircularCategories;
