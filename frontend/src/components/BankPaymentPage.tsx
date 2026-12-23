import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface BankPaymentPageProps {
  onBack: () => void;
  total: number;
}

export const BankPaymentPage: React.FC<BankPaymentPageProps> = ({ onBack, total }) => {
  const banks = [
    { name: 'Awash Bank', account: '01234567890123', color: 'from-red-600 to-red-700' },
    { name: 'Abyssinia Bank', account: '98765432109876', color: 'from-purple-600 to-purple-700' },
    { name: 'Zemen Bank', account: '11223344556677', color: 'from-green-600 to-green-700' },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-6 border-b border-gray-200">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-700 hover:text-green-600"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>
        <h2 className="text-xl font-bold text-gray-900">Bank Transfer</h2>
        <div className="w-16"></div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <p className="text-lg text-gray-600 mb-4">Total: <span className="font-bold text-green-600">{total.toFixed(2)} ETB</span></p>

        <div className="space-y-3">
          {banks.map((bank) => (
            <div
              key={bank.name}
              className={`bg-gradient-to-r ${bank.color} text-white rounded-xl p-4 shadow-lg`}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold">{bank.name}</h3>
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4 10v7h3v-7H4zm6 0v7h3v-7h-3zM2 22h19v-3H2v3zm14-12v7h3v-7h-3zm-4.5-9L2 6v2h19V6l-9.5-5z"/>
                </svg>
              </div>
              
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 space-y-1">
                <div>
                  <p className="text-xs opacity-90">Account Number</p>
                  <p className="text-sm font-mono font-bold">{bank.account}</p>
                </div>
                <div>
                  <p className="text-xs opacity-90">Account Name</p>
                  <p className="text-sm font-semibold">Nesu Market</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <h3 className="font-bold text-blue-900 mb-2 text-sm">📋 Instructions</h3>
          <ol className="space-y-1 text-xs text-blue-800">
            <li>1. Transfer exact amount to any bank above</li>
            <li>2. Screenshot the transaction</li>
            <li>3. Send to WhatsApp: +251 911 123 456</li>
            <li>4. Wait for confirmation (5-10 min)</li>
          </ol>
        </div>
      </div>
    </div>
  );
};