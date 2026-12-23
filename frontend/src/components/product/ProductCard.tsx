import React, { useState } from 'react';
import { ShoppingCart, Plus, Minus, Zap } from 'lucide-react';
import { Product } from '@/types';
import { useAppStore } from '@/store';
import { useTranslation } from '@/hooks/useTranslation';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  
  const { addToCart, language } = useAppStore();
  const { t } = useTranslation();

  const handleAddToCart = async () => {
    setIsAdding(true);
    addToCart(product, quantity);
    
    // Animation feedback
    setTimeout(() => {
      setIsAdding(false);
      setQuantity(1);
    }, 600);
  };

  const currentPrice = product.isOffer && product.offerPrice ? product.offerPrice : product.price;
  const originalPrice = product.price;

  return (
    <div className="card group hover:scale-105 transition-all duration-300 relative overflow-hidden">
      {/* Offer Badge */}
      {product.isOffer && (
        <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1 animate-pulse">
          <Zap className="w-3 h-3" />
          <span>{t('offers')}</span>
        </div>
      )}

      {/* Product Image */}
      <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl mb-4 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-6xl">
          {product.category === 'fruits' && '🍎'}
          {product.category === 'bakery' && '🍞'}
          {product.category === 'dairy' && '🥛'}
          {product.category === 'drinks' && '🥤'}
          {product.category === 'snacks' && '🍿'}
          {product.category === 'household' && '🧽'}
        </div>
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg">
            <p className="text-sm font-medium text-gray-800">Quick View</p>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-gray-900 text-lg">
            {product.name[language]}
          </h3>
          
          {/* Stock Status */}
          <div className="flex items-center space-x-2 mt-1">
            <div className={`w-2 h-2 rounded-full ${product.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <span className="text-sm text-gray-600">
              {product.stock > 0 ? `${product.stock} ${t('inStock')}` : t('outOfStock')}
            </span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center space-x-2">
          <span className="text-2xl font-bold text-primary-600">
            {currentPrice.toFixed(2)} ETB
          </span>
          {product.isOffer && (
            <span className="text-lg text-gray-500 line-through">
              {originalPrice.toFixed(2)} ETB
            </span>
          )}
        </div>

        {/* Quantity Selector & Add to Cart */}
        {product.stock > 0 && (
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={isAdding}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                isAdding
                  ? 'bg-green-500 text-white scale-95'
                  : 'bg-primary-500 hover:bg-primary-600 text-white hover:scale-105'
              }`}
            >
              <ShoppingCart className={`w-4 h-4 ${isAdding ? 'animate-bounce' : ''}`} />
              <span>{isAdding ? '✓' : t('addToCart')}</span>
            </button>
          </div>
        )}

        {/* Out of Stock Button */}
        {product.stock === 0 && (
          <button
            disabled
            className="w-full py-3 bg-gray-200 text-gray-500 rounded-lg font-medium cursor-not-allowed"
          >
            {t('outOfStock')}
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;