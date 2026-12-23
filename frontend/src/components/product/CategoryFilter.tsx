import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CategoryFilterProps {
  onFilterChange: (selected: string[]) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ onFilterChange }) => {
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['fresh-produce']);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const categories = [
    {
      id: 'fresh-produce',
      name: 'Fresh Produce',
      icon: '🥬',
      items: ['Fruits', 'Vegetables', 'Herbs', 'Salads']
    },
    {
      id: 'meat-seafood',
      name: 'Meat & Seafood',
      icon: '🥩',
      items: ['Beef', 'Chicken', 'Fish', 'Shellfish']
    },
    {
      id: 'dairy-eggs',
      name: 'Dairy & Eggs',
      icon: '🥛',
      items: ['Milk', 'Cheese', 'Yogurt', 'Butter']
    },
    {
      id: 'pantry',
      name: 'Pantry Essentials',
      icon: '🏺',
      items: ['Grains', 'Canned Goods', 'Spices', 'Oils']
    }
  ];

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const toggleItem = (item: string) => {
    const newSelected = selectedItems.includes(item)
      ? selectedItems.filter(i => i !== item)
      : [...selectedItems, item];
    
    setSelectedItems(newSelected);
    onFilterChange(newSelected);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-32">
      <h3 className="text-xl font-bold text-[#2C2C2C] mb-6">Filter by Category</h3>
      
      <div className="space-y-2">
        {categories.map((category) => (
          <div key={category.id} className="border-b border-gray-100 pb-2">
            <button
              onClick={() => toggleCategory(category.id)}
              className="w-full flex items-center justify-between py-3 hover:bg-gray-50 rounded-lg px-2 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{category.icon}</span>
                <span className="font-semibold text-gray-800">{category.name}</span>
              </div>
              {expandedCategories.includes(category.id) ? (
                <ChevronUp className="w-5 h-5 text-gray-500" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-500" />
              )}
            </button>

            <AnimatePresence>
              {expandedCategories.includes(category.id) && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="pl-12 py-2 space-y-2">
                    {category.items.map((item) => (
                      <label
                        key={item}
                        className="flex items-center space-x-3 py-2 cursor-pointer hover:bg-gray-50 rounded-lg px-2 transition-colors group"
                      >
                        <div className="relative">
                          <input
                            type="checkbox"
                            checked={selectedItems.includes(item)}
                            onChange={() => toggleItem(item)}
                            className="w-5 h-5 rounded border-2 border-gray-300 text-[#7CB342] focus:ring-2 focus:ring-[#7CB342] cursor-pointer"
                          />
                          {selectedItems.includes(item) && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="absolute inset-0 flex items-center justify-center pointer-events-none"
                            >
                              <span className="text-white text-xs">✓</span>
                            </motion.div>
                          )}
                        </div>
                        <span className="text-gray-700 group-hover:text-[#7CB342] transition-colors">
                          {item}
                        </span>
                      </label>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {selectedItems.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 pt-6 border-t border-gray-200"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-gray-700">
              {selectedItems.length} selected
            </span>
            <button
              onClick={() => {
                setSelectedItems([]);
                onFilterChange([]);
              }}
              className="text-sm text-[#FF7043] hover:underline font-medium"
            >
              Clear all
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedItems.map((item) => (
              <motion.span
                key={item}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="bg-[#7CB342] text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1"
              >
                <span>{item}</span>
                <button
                  onClick={() => toggleItem(item)}
                  className="ml-1 hover:bg-white/20 rounded-full w-4 h-4 flex items-center justify-center"
                >
                  ×
                </button>
              </motion.span>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default CategoryFilter;
