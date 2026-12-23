import { useState, useEffect } from 'react';
import { getProducts, getOrders } from '../services/api';
import { Package, ShoppingCart, DollarSign, TrendingUp, ArrowRight, Plus, Boxes } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ totalProducts: 0, totalOrders: 0, lowStock: 0, revenue: 0 });

  useEffect(() => { loadStats(); }, []);

  const loadStats = async () => {
    try {
      const products = await getProducts();
      let orders = [];
      try { orders = await getOrders(); } catch (_) {}
      setStats({
        totalProducts: products.length,
        totalOrders: orders.length,
        lowStock: products.filter(p => p.stock < 3).length,
        revenue: orders.reduce((s, o) => s + (o.total || 0), 0),
      });
    } catch (e) { console.error(e); }
  };

  const statCards = [
    { label: 'Total Artifacts', value: stats.totalProducts, icon: Package,     bg: 'bg-[#2C1810]', text: 'text-[#D4AF37]' },
    { label: 'Total Orders',    value: stats.totalOrders,   icon: ShoppingCart, bg: 'bg-[#4A3728]', text: 'text-white' },
    { label: 'Low Stock',       value: stats.lowStock,      icon: TrendingUp,   bg: 'bg-amber-700', text: 'text-white', path: '/dashboard/inventory' },
    { label: 'Revenue (ETB)',   value: stats.revenue.toLocaleString(), icon: DollarSign, bg: 'bg-[#6B4C35]', text: 'text-white', path: null },
  ];

  const quickActions = [
    { label: 'Add Artifact',     sub: 'List a new piece in the collection', icon: Plus,         color: 'text-[#D4AF37]', path: '/dashboard/products/add' },
    { label: 'Manage Artifacts', sub: 'Edit, update or remove pieces',      icon: Package,      color: 'text-[#2C1810]', path: '/dashboard/products' },
    { label: 'View Orders',      sub: 'Track and manage customer orders',   icon: ShoppingCart, color: 'text-[#2C1810]', path: '/dashboard/orders' },
    { label: 'Inventory',        sub: 'Monitor and update stock levels',    icon: Boxes,        color: 'text-[#2C1810]', path: '/dashboard/inventory' },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-[#2C1810] p-10">
        <p className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] mb-3">Welcome Back</p>
        <h1 className="font-serif text-4xl text-white mb-3">Dashboard Overview</h1>
        <p className="text-white/50 text-sm mb-6 max-w-xl">
          Manage your Axum Artifact Gallery. Track pieces, orders, and inventory all in one place.
        </p>
        <div className="flex gap-3">
          <button onClick={() => navigate('/dashboard/products/add')}
            className="bg-[#D4AF37] text-[#2C1810] px-6 py-3 text-xs tracking-widest uppercase font-bold hover:bg-[#B8962E] transition-all flex items-center gap-2">
            <Plus size={16} /> Add Artifact
          </button>
          <button onClick={() => navigate('/dashboard/products')}
            className="border border-white/20 text-white px-6 py-3 text-xs tracking-widest uppercase font-bold hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all flex items-center gap-2">
            View Collection <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((s) => (
          <div key={s.label} className={`${s.bg} p-6 ${s.path ? 'cursor-pointer hover:opacity-90' : ''}`} onClick={() => s.path && navigate(s.path)}>
            <s.icon className={`${s.text} mb-3`} size={24} />
            <p className="text-white/50 text-xs tracking-widest uppercase mb-1">{s.label}</p>
            <p className={`font-serif text-3xl ${s.text}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {quickActions.map((a) => (
          <div key={a.label} onClick={() => navigate(a.path)}
            className="bg-white border border-[#E8DDD0] p-8 cursor-pointer hover:border-[#D4AF37] hover:shadow-md transition-all group">
            <a.icon className={`${a.color} mb-4 group-hover:scale-110 transition-transform`} size={28} />
            <h3 className="font-serif text-xl text-[#2C1810] mb-1">{a.label}</h3>
            <p className="text-sm text-[#2C1810]/40 mb-4">{a.sub}</p>
            <span className="text-xs tracking-widest uppercase text-[#D4AF37] flex items-center gap-1 group-hover:gap-2 transition-all">
              Go <ArrowRight size={12} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
