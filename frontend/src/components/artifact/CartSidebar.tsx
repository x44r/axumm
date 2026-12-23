import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { CartItem } from '@/types';

interface Props {
  cart: CartItem[];
  cartTotal: number;
  cartCount: number;
  onClose: () => void;
  onUpdateQty: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onCheckout: () => void;
}

const CartSidebar: React.FC<Props> = ({
  cart, cartTotal, cartCount, onClose, onUpdateQty, onRemove, onClear, onCheckout,
}) => (
  <div className="fixed inset-0 z-50 flex justify-end">
    <div className="absolute inset-0 bg-[#2C1810]/60 backdrop-blur-sm" onClick={onClose} />
    <div className="relative w-full max-w-md bg-[#FAF7F2] h-full flex flex-col shadow-2xl animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-[#E8DDD0]">
        <div>
          <h2 className="font-serif text-2xl text-[#2C1810]">Your Collection</h2>
          <p className="text-xs tracking-widest uppercase text-[#2C1810]/40 mt-0.5">{cartCount} {cartCount === 1 ? 'piece' : 'pieces'}</p>
        </div>
        <div className="flex items-center gap-2">
          {cart.length > 0 && (
            <button onClick={() => { if (window.confirm('Remove all items?')) onClear(); }}
              className="p-2 text-[#2C1810]/40 hover:text-red-500 transition-colors">
              <Trash2 className="w-4 h-4" />
            </button>
          )}
          <button onClick={onClose} className="p-2 text-[#2C1810]/60 hover:text-[#2C1810] transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center py-16">
            <ShoppingBag className="w-12 h-12 text-[#2C1810]/20 mb-4" />
            <p className="font-serif text-xl text-[#2C1810]/40 mb-2">Your cart is empty</p>
            <p className="text-xs tracking-wider text-[#2C1810]/30 uppercase">Explore our collection</p>
            <button onClick={onClose} className="btn-outline mt-6">Browse Artifacts</button>
          </div>
        ) : (
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.product.id} className="flex gap-4 py-4 border-b border-[#E8DDD0]">
                <div className="w-20 h-20 bg-[#F0EAE0] flex-shrink-0 overflow-hidden">
                  <img src={item.product.image} alt={item.product.name.en}
                    className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] tracking-widest uppercase text-[#D4AF37] mb-0.5">
                    {item.product.category.replace('-', ' ')}
                  </p>
                  <p className="font-serif text-sm text-[#2C1810] leading-snug mb-2 line-clamp-2">
                    {item.product.name.en}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 border border-[#E8DDD0]">
                      <button onClick={() => onUpdateQty(item.product.id, item.quantity - 1)}
                        className="p-1.5 hover:bg-[#F0EAE0] transition-colors">
                        <Minus className="w-3 h-3 text-[#2C1810]" />
                      </button>
                      <span className="text-sm w-6 text-center text-[#2C1810]">{item.quantity}</span>
                      <button onClick={() => onUpdateQty(item.product.id, item.quantity + 1)}
                        className="p-1.5 hover:bg-[#F0EAE0] transition-colors">
                        <Plus className="w-3 h-3 text-[#2C1810]" />
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-serif text-sm text-[#2C1810]">
                        {(item.product.price * item.quantity).toLocaleString()} ETB
                      </span>
                      <button onClick={() => onRemove(item.product.id)}
                        className="text-[#2C1810]/30 hover:text-red-500 transition-colors">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      {cart.length > 0 && (
        <div className="px-6 py-5 border-t border-[#E8DDD0] bg-white">
          <div className="flex justify-between items-baseline mb-1">
            <span className="text-xs tracking-widest uppercase text-[#2C1810]/50">Total</span>
            <span className="font-serif text-2xl text-[#2C1810]">{cartTotal.toLocaleString()} ETB</span>
          </div>
          <p className="text-xs text-[#2C1810]/40 mb-4">Shipping & authentication certificate included</p>
          <button onClick={onCheckout} className="btn-gold w-full text-center py-4">
            Proceed to Checkout
          </button>
          <p className="text-center text-xs text-[#2C1810]/30 mt-3 tracking-wider uppercase">
            Demo checkout — no real payment
          </p>
        </div>
      )}
    </div>
  </div>
);

export default CartSidebar;
