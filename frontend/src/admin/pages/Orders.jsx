import { useState, useEffect } from 'react';
import { getOrders, updateOrderStatus } from '../services/api';
import { ShoppingBag } from 'lucide-react';

const STATUS_COLORS = {
  pending:   'bg-amber-100 text-amber-700 border border-amber-200',
  confirmed: 'bg-blue-100 text-blue-700 border border-blue-200',
  delivered: 'bg-green-100 text-green-700 border border-green-200',
  cancelled: 'bg-red-100 text-red-700 border border-red-200',
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadOrders(); }, []);

  const loadOrders = async () => {
    try {
      const data = await getOrders();
      setOrders(data.orders || data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      setOrders(orders.map(o => o._id === orderId ? { ...o, status: newStatus } : o));
    } catch (e) {
      alert('Error updating status');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-8 h-8 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-4xl text-[#2C1810] mb-1">Orders</h1>
        <p className="text-xs tracking-widest uppercase text-[#2C1810]/40">Customer purchase history</p>
      </div>

      <div className="bg-white border border-[#E8DDD0] overflow-hidden">
        {orders.length === 0 ? (
          <div className="p-16 text-center">
            <ShoppingBag size={40} className="mx-auto mb-4 text-[#D4AF37]/40" />
            <p className="font-serif text-xl text-[#2C1810]/30">No orders yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#FAF7F2]">
                  <th className="px-6 py-4 text-left text-xs font-bold tracking-widest uppercase text-[#2C1810]/40">Customer</th>
                  <th className="px-6 py-4 text-left text-xs font-bold tracking-widest uppercase text-[#2C1810]/40">Items</th>
                  <th className="px-6 py-4 text-left text-xs font-bold tracking-widest uppercase text-[#2C1810]/40">Total</th>
                  <th className="px-6 py-4 text-left text-xs font-bold tracking-widest uppercase text-[#2C1810]/40">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-bold tracking-widest uppercase text-[#2C1810]/40">Date</th>
                  <th className="px-6 py-4 text-left text-xs font-bold tracking-widest uppercase text-[#2C1810]/40">Update</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DDD0]">
                {orders.map((order) => (
                  <tr key={order._id} className="hover:bg-[#FAF7F2] transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-serif text-[#2C1810] font-semibold">{order.customerName}</p>
                      <p className="text-xs text-[#2C1810]/40">{order.customerPhone}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#2C1810]/60">{order.items?.length} piece(s)</td>
                    <td className="px-6 py-4">
                      <span className="font-serif text-[#2C1810]">{order.total?.toLocaleString()} ETB</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-3 py-1 rounded-full font-semibold ${STATUS_COLORS[order.status] || 'bg-gray-100 text-gray-600'}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-[#2C1810]/40">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                        className="px-3 py-2 border border-[#E8DDD0] text-xs text-[#2C1810] focus:outline-none focus:border-[#D4AF37] bg-white"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
