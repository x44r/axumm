import React, { useState } from 'react';
import { ArrowLeft, User, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

interface CustomerInfoFormProps {
  onBack: () => void;
  onSubmit: (info: CustomerInfo) => void;
  total: number;
  initialData?: CustomerInfo;
}

export interface CustomerInfo {
  name: string;
  phone: string;
  address: string;
}

export const CustomerInfoForm: React.FC<CustomerInfoFormProps> = ({ onBack, onSubmit, total, initialData }) => {
  const [formData, setFormData] = useState<CustomerInfo>(initialData || {
    name: '',
    phone: '',
    address: ''
  });

  const [errors, setErrors] = useState<Partial<CustomerInfo>>({});

  const validateForm = () => {
    const newErrors: Partial<CustomerInfo> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    } else if (!/^(\+251|0)?[79]\d{8}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Invalid Ethiopian phone number';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleChange = (field: keyof CustomerInfo, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-[#FFF8F0] to-[#FFE0B2]">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-[#FFE0B2] bg-white/50 backdrop-blur-sm">
        <button onClick={onBack} className="flex items-center space-x-2 text-gray-700 hover:text-[#7CB342]">
          <ArrowLeft className="w-5 h-5" />
          <span className="font-semibold">Back</span>
        </button>
        <h2 className="text-xl font-bold text-[#2C2C2C]">Delivery Information</h2>
        <div className="w-20"></div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Order Summary */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-[#FFE0B2]">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Order Total</h3>
            <p className="text-3xl font-bold text-[#7CB342]">{total.toFixed(2)} ETB</p>
            <p className="text-sm text-gray-600 mt-2">Free delivery included</p>
          </div>

          {/* Customer Info */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-[#FFE0B2] space-y-4">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Your Information</h3>

            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="Enter your full name"
                  className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7CB342]/20 transition-all ${
                    errors.name ? 'border-red-500' : 'border-gray-200 focus:border-[#7CB342]'
                  }`}
                />
              </div>
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number *
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="+251 911 123 456"
                  className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7CB342]/20 transition-all ${
                    errors.phone ? 'border-red-500' : 'border-gray-200 focus:border-[#7CB342]'
                  }`}
                />
              </div>
              {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Delivery Address *
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <textarea
                  value={formData.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  placeholder="Enter your full delivery address"
                  rows={3}
                  className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7CB342]/20 transition-all resize-none ${
                    errors.address ? 'border-red-500' : 'border-gray-200 focus:border-[#7CB342]'
                  }`}
                />
              </div>
              {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
            </div>
          </div>

          {/* Info Note */}
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
            <p className="text-sm text-blue-800">
              <strong>📱 SMS Confirmation:</strong> You'll receive order confirmation via SMS after payment verification.
            </p>
          </div>
        </form>
      </div>

      {/* Submit Button */}
      <div className="p-6 border-t border-[#FFE0B2] bg-white/50 backdrop-blur-sm">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSubmit}
          className="w-full py-4 bg-gradient-to-r from-[#7CB342] to-[#689F38] text-white rounded-xl font-bold text-lg hover:shadow-xl transition-all"
        >
          Continue to Payment
        </motion.button>
      </div>
    </div>
  );
};
