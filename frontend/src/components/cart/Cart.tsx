import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, MessageCircle } from 'lucide-react';
import { useAppStore } from '@/store';
import { useTranslation } from '@/hooks/useTranslation';

const Cart: React.FC = () => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    address: '',
    contactMethod: 'whatsapp' as 'whatsapp' | 'phone' | 'email'
  });

  const {
    cart,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartTotal,
    cartCount,
    language,
    addOrder
  } = useAppStore();

  const { t } = useTranslation();

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setIsCheckingOut(true);
  };

  const handlePlaceOrder = () => {
    if (!customerInfo.name || !customerInfo.phone || !customerInfo.address) {
      alert('Please fill in all required fields');
      return;
    }

    // Create order
    const order = {
      id: Date.now().toString(),
      items: cart,
      customerInfo,
      total: cartTotal,
      status: 'new' as const,
      createdAt: new Date()
    };

    addOrder(order);

    // Generate WhatsApp message
    const orderDetails = cart.map(item => 
      `${item.product.name[language]} x${item.quantity} - ${(
        (item.product.isOffer && item.product.offerPrice ? item.product.offerPrice : item.product.price) * item.quantity
      ).toFixed(2)} ETB`
    ).join('\n');

    const whatsappMessage = encodeURIComponent(
      `🛒 New Order from GreenLight Mini Market\n\n` +
      `👤 Customer: ${customerInfo.name}\n` +
      `📞 Phone: ${customerInfo.phone}\n` +
      `📍 Address: ${customerInfo.address}\n\n` +
      `📦 Order Details:\n${orderDetails}\n\n` +
      `💰 Total: ${cartTotal.toFixed(2)} ETB\n\n` +
      `Preferred contact: ${customerInfo.contactMethod}`
    );

    // Open WhatsApp
    window.open(`https://wa.me/1234567890?text=${whatsappMessage}`, '_blank');

    // Clear cart and close
    clearCart();
    setCartOpen(false);
    setIsCheckingOut(false);
    setCustomerInfo({ name: '', phone: '', address: '', contactMethod: 'whatsapp' });

    // Show success message
    alert(t('orderPlaced'));
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setCartOpen(false)}
      />

      {/* Cart Panel */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl animate-slide-up">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-6 h-6 text-primary-500" />
              <h2 className="text-xl font-bold text-gray-900">
                {t('cart')} ({cartCount})
              </h2>
            </div>
            <button
              onClick={() => setCartOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Your cart is empty</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => {
                  const price = item.product.isOffer && item.product.offerPrice 
                    ? item.product.offerPrice 
                    : item.product.price;
                  
                  return (
                    <div key={item.product.id} className="flex items-center space-x-4 bg-gray-50 rounded-xl p-4">
                      {/* Product Image */}
                      <div className="w-16 h-16 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center text-2xl">
                        {item.product.category === 'fruits' && '🍎'}
                        {item.product.category === 'bakery' && '🍞'}
                        {item.product.category === 'dairy' && '🥛'}
                        {item.product.category === 'drinks' && '🥤'}
                        {item.product.category === 'snacks' && '🍿'}
                        {item.product.category === 'household' && '🧽'}
                      </div>

                      {/* Product Info */}
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">
                          {item.product.name[language]}
                        </h3>
                        <p className="text-primary-600 font-semibold">
                          {price.toFixed(2)} ETB
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center bg-white rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center bg-white rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="w-8 h-8 flex items-center justify-center text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Checkout Section */}
          {cart.length > 0 && (
            <div className="border-t border-gray-200 p-6 space-y-4">
              {!isCheckingOut ? (
                <>
                  {/* Total */}
                  <div className="flex items-center justify-between text-xl font-bold">
                    <span>{t('total')}:</span>
                    <span className="text-primary-600">{cartTotal.toFixed(2)} ETB</span>
                  </div>

                  {/* Checkout Button */}
                  <button
                    onClick={handleCheckout}
                    className="w-full btn-primary flex items-center justify-center space-x-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>{t('checkout')}</span>
                  </button>
                </>
              ) : (
                <>
                  {/* Customer Info Form */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-gray-900">Customer Information</h3>
                    
                    <input
                      type="text"
                      placeholder={t('name')}
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                    
                    <input
                      type="tel"
                      placeholder={t('phone')}
                      value={customerInfo.phone}
                      onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                    
                    <textarea
                      placeholder={t('address')}
                      value={customerInfo.address}
                      onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent h-20 resize-none"
                    />

                    <select
                      value={customerInfo.contactMethod}
                      onChange={(e) => setCustomerInfo({...customerInfo, contactMethod: e.target.value as any})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="whatsapp">WhatsApp</option>
                      <option value="phone">Phone Call</option>
                      <option value="email">Email</option>
                    </select>
                  </div>

                  {/* Place Order Button */}
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setIsCheckingOut(false)}
                      className="flex-1 btn-secondary"
                    >
                      Back
                    </button>
                    <button
                      onClick={handlePlaceOrder}
                      className="flex-1 btn-primary"
                    >
                      Place Order
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;