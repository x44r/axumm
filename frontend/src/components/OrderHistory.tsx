import React from 'react';
import { Clock, Package } from 'lucide-react';
import { useAppStore } from '@/store';

export const OrderHistory: React.FC = () => {
  const { orderHistory, language } = useAppStore();

  if (orderHistory.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center py-12">
        <div className="w-24 h-24 bg-white/80 rounded-full flex items-center justify-center mb-4">
          <Package className="w-12 h-12 text-gray-300" />
        </div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">No order history</h3>
        <p className="text-gray-500">Your past orders will appear here</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orderHistory.map((order) => {
        const timeAgo = Math.floor((Date.now() - new Date(order.date).getTime()) / 60000);
        const timeText = timeAgo < 1 ? 'Just now' : timeAgo < 60 ? `${timeAgo}m ago` : `${Math.floor(timeAgo / 60)}h ago`;
        
        return (
          <div key={order.id} className="bg-white rounded-2xl p-4 shadow-md border border-[#FFE0B2]/30">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="font-bold text-gray-900 text-sm">{order.orderNumber}</p>
                <p className="text-xs text-gray-500 flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>{timeText}</span>
                </p>
              </div>
              <span className="px-3 py-1 bg-orange-100 text-orange-600 text-xs font-semibold rounded-full">
                {order.status === 'pending' ? 'Pending' : order.status === 'confirmed' ? 'Confirmed' : 'Delivered'}
              </span>
            </div>
            
            <div className="space-y-2 mb-3">
              {order.items.slice(0, 2).map((item) => (
                <div key={item.product.id} className="flex items-center space-x-2 text-sm">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img src={item.product.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-700 truncate text-xs">{item.product.name[language]}</p>
                    <p className="text-gray-500 text-xs">x{item.quantity}</p>
                  </div>
                </div>
              ))}
              {order.items.length > 2 && (
                <p className="text-xs text-gray-500 pl-12">+{order.items.length - 2} more items</p>
              )}
            </div>
            
            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <span className="text-sm text-gray-600">Total</span>
              <span className="text-lg font-bold text-[#7CB342]">{order.total.toFixed(2)} ETB</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
