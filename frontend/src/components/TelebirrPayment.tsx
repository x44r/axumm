import React, { useState } from 'react';
import { ArrowLeft, Upload, Check, Copy, Phone } from 'lucide-react';
import { useAppStore } from '@/store';
import { motion } from 'framer-motion';
import { sendOrderNotifications } from '@/services/notifications';
import type { CustomerInfo } from './CustomerInfoForm';

interface TelebirrPaymentProps {
  onBack: () => void;
  total: number;
  customerInfo: CustomerInfo;
}

export const TelebirrPayment: React.FC<TelebirrPaymentProps> = ({ onBack, total, customerInfo }) => {
  const { cart, language } = useAppStore();
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [canClose, setCanClose] = useState(false);
  
  // Capture cart snapshot on mount
  const [cartSnapshot] = useState(cart);
  
  const telebirrNumber = '+251 911 123 456';
  const orderNumber = `ORD-${Date.now()}`;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setScreenshot(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(telebirrNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async () => {
    if (screenshot) {
      setSubmitted(true);
      
      // Prepare order details
      const orderDetails = {
        orderNumber,
        customerName: customerInfo.name,
        customerEmail: 'noemail@nesumarket.com',
        customerPhone: customerInfo.phone,
        items: cartSnapshot.map(item => ({
          name: item.product.name[language],
          quantity: item.quantity,
          price: item.product.isOffer && item.product.offerPrice ? item.product.offerPrice : item.product.price
        })),
        total,
        paymentMethod: 'telebirr' as const
      };

      // Send notifications
      await sendOrderNotifications(orderDetails, previewUrl);
      
      // Wait 3 seconds before allowing close
      setTimeout(() => setCanClose(true), 3000);
    }
  };

  const handleClose = () => {
    const store = useAppStore.getState();
    store.clearCart();
    store.setCartOpen(false);
    window.location.reload();
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-[#FFF8F0] to-[#FFE0B2]" onClick={submitted && canClose ? handleClose : undefined}>
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-[#FFE0B2] bg-white/50 backdrop-blur-sm">
        <button onClick={onBack} className="flex items-center space-x-2 text-gray-700 hover:text-[#7CB342]">
          <ArrowLeft className="w-5 h-5" />
          <span className="font-semibold">Back</span>
        </button>
        <h2 className="text-xl font-bold text-[#2C2C2C]">Telebirr Payment</h2>
        <div className="w-20"></div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Order Receipt */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-[#FFE0B2]">
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
            <h3 className="text-lg font-bold text-gray-900">Order Receipt</h3>
            <span className="text-sm text-gray-500">{orderNumber}</span>
          </div>

          {/* Order Items */}
          <div className="space-y-3 mb-4">
            {cartSnapshot.map((item) => {
              const itemPrice = item.product.isOffer && item.product.offerPrice 
                ? item.product.offerPrice 
                : item.product.price;
              const itemTotal = itemPrice * item.quantity;
              
              return (
                <div key={item.product.id} className="flex justify-between items-center">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 text-sm">{item.product.name[language]}</p>
                    <p className="text-xs text-gray-500">{itemPrice.toFixed(2)} ETB × {item.quantity}</p>
                  </div>
                  <span className="font-semibold text-gray-900">{itemTotal.toFixed(2)} ETB</span>
                </div>
              );
            })}
          </div>

          {/* Totals */}
          <div className="border-t border-gray-200 pt-4 space-y-2">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span className="font-semibold">{total.toFixed(2)} ETB</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Delivery</span>
              <span className="font-semibold text-[#7CB342]">Free</span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-gray-200">
              <span className="text-xl font-bold text-gray-900">Total</span>
              <span className="text-2xl font-bold text-[#FF9800]">{total.toFixed(2)} ETB</span>
            </div>
          </div>
        </div>

        {/* Payment Instructions */}
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 border-2 border-orange-200">
          <div className="flex items-center space-x-3 mb-4">
            <img src="/tekebirrlogo/telebirr-logo.avif" alt="Telebirr" className="w-12 h-12 bg-white rounded-lg p-2 shadow-md" />
            <div>
              <h3 className="text-lg font-bold text-gray-900">Pay with Telebirr</h3>
              <p className="text-sm text-gray-600">Follow the steps below</p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Step 1 */}
            <div className="flex space-x-3">
              <div className="flex-shrink-0 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">1</div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900 mb-1">Open Telebirr App</p>
                <p className="text-sm text-gray-600">Launch your Telebirr mobile application</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex space-x-3">
              <div className="flex-shrink-0 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">2</div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900 mb-2">Send Money to:</p>
                <div className="bg-white rounded-xl p-4 border-2 border-orange-300">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-orange-500" />
                      <span className="text-lg font-bold text-gray-900">{telebirrNumber}</span>
                    </div>
                    <button
                      onClick={copyToClipboard}
                      className="flex items-center space-x-1 px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      <span className="text-sm font-medium">{copied ? 'Copied!' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex space-x-3">
              <div className="flex-shrink-0 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">3</div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900 mb-1">Enter Amount</p>
                <div className="bg-white rounded-xl p-3 border-2 border-orange-300">
                  <p className="text-2xl font-bold text-orange-600">{total.toFixed(2)} ETB</p>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex space-x-3">
              <div className="flex-shrink-0 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">4</div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900 mb-1">Add Reference</p>
                <p className="text-sm text-gray-600">Use order number: <span className="font-mono font-bold">{orderNumber}</span></p>
              </div>
            </div>
          </div>
        </div>

        {/* Upload Screenshot */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-[#FFE0B2]">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Upload Payment Proof</h3>
          <p className="text-sm text-gray-600 mb-4">Take a screenshot of your successful payment and upload it here</p>

          {!previewUrl ? (
            <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-[#7CB342] hover:bg-gray-50 transition-all">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <Upload className="w-12 h-12 text-gray-400 mb-3" />
                <p className="mb-2 text-sm text-gray-600 font-semibold">Click to upload screenshot</p>
                <p className="text-xs text-gray-500">PNG, JPG or JPEG (MAX. 5MB)</p>
              </div>
              <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
            </label>
          ) : (
            <div className="space-y-4">
              <div className="relative rounded-xl overflow-hidden border-2 border-[#7CB342]">
                <img src={previewUrl} alt="Payment screenshot" className="w-full h-64 object-contain bg-gray-50" />
                <button
                  onClick={() => {
                    setScreenshot(null);
                    setPreviewUrl('');
                  }}
                  className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                >
                  Remove
                </button>
              </div>
              <p className="text-sm text-green-600 font-semibold flex items-center space-x-2">
                <Check className="w-4 h-4" />
                <span>Screenshot uploaded successfully!</span>
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Submit Button */}
      <div className="p-6 border-t border-[#FFE0B2] bg-white/50 backdrop-blur-sm">
        {submitted ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-gradient-to-r from-green-400 to-green-500 text-white p-6 rounded-2xl text-center space-y-3 shadow-xl"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5, repeat: 2 }}
            >
              <Check className="w-16 h-16 mx-auto stroke-[3]" />
            </motion.div>
            <h3 className="text-xl font-bold">Payment Confirmed!</h3>
            <p className="text-sm">✅ Check your SMS for order details</p>
            <p className="text-xs opacity-80">Order: {orderNumber}</p>
            {canClose ? (
              <p className="text-xs opacity-70 mt-2">Click anywhere to close</p>
            ) : (
              <p className="text-xs opacity-70 mt-2">Please wait...</p>
            )}
          </motion.div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSubmit}
            disabled={!screenshot}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
              screenshot
                ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:shadow-xl'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Submit Payment
          </motion.button>
        )}
        {!screenshot && !submitted && (
          <p className="text-center text-sm text-gray-500 mt-2">Please upload payment screenshot to continue</p>
        )}
      </div>
    </div>
  );
};
