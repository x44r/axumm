import { useState, useEffect } from 'react';
import { getProducts, getOrders } from '../services/api';
import { Package, ShoppingCart, DollarSign, TrendingUp, Sparkles, ArrowRight, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    lowStock: 0,
    revenue: 0
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const productsData = await getProducts();
      const products = productsData.products || productsData;
      
      let ordersData = { orders: [] };
      try {
        ordersData = await getOrders();
      } catch (err) {
        console.log('Orders not accessible');
      }
      
      const orders = ordersData.orders || [];
      const lowStock = products.filter(p => p.stock < 10).length;
      const revenue = orders.reduce((sum, order) => sum + order.total, 0);

      setStats({
        totalProducts: products.length,
        totalOrders: orders.length,
        lowStock,
        revenue
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  return (
    <div className="space-y-8">
      {/* Hero Cover Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600 p-12 shadow-2xl">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="text-yellow-300" size={32} />
            <span className="text-white/80 font-semibold text-lg">Welcome Back!</span>
          </div>
          <h1 className="text-5xl font-bold text-white mb-4">
            Dashboard Overview
          </h1>
          <p className="text-white/90 text-xl mb-8 max-w-2xl">
            Manage your GreenLight Mini Market with ease. Track products, orders, and revenue all in one place.
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => navigate('/dashboard/products/add')}
              className="bg-white text-green-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-green-50 transition-all duration-300 hover:scale-105 shadow-xl flex items-center gap-2"
            >
              <Plus size={24} />
              Add New Product
            </button>
            <button
              onClick={() => navigate('/dashboard/products')}
              className="bg-white/20 backdrop-blur-lg text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/30 transition-all duration-300 hover:scale-105 border-2 border-white/30 flex items-center gap-2"
            >
              View All Products
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Products */}
        <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500 to-blue-600 p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
          <div className="relative z-10">
            <div className="bg-white/20 backdrop-blur-lg w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
              <Package className="text-white" size={32} />
            </div>
            <p className="text-white/80 text-sm font-semibold mb-2">Total Products</p>
            <p className="text-white text-4xl font-bold">{stats.totalProducts}</p>
          </div>
        </div>

        {/* Total Orders */}
        <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-500 to-emerald-600 p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
          <div className="relative z-10">
            <div className="bg-white/20 backdrop-blur-lg w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
              <ShoppingCart className="text-white" size={32} />
            </div>
            <p className="text-white/80 text-sm font-semibold mb-2">Total Orders</p>
            <p className="text-white text-4xl font-bold">{stats.totalOrders}</p>
          </div>
        </div>

        {/* Low Stock */}
        <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-500 to-red-600 p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
          <div className="relative z-10">
            <div className="bg-white/20 backdrop-blur-lg w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
              <TrendingUp className="text-white" size={32} />
            </div>
            <p className="text-white/80 text-sm font-semibold mb-2">Low Stock Alert</p>
            <p className="text-white text-4xl font-bold">{stats.lowStock}</p>
          </div>
        </div>

        {/* Revenue */}
        <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-500 to-pink-600 p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
          <div className="relative z-10">
            <div className="bg-white/20 backdrop-blur-lg w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
              <DollarSign className="text-white" size={32} />
            </div>
            <p className="text-white/80 text-sm font-semibold mb-2">Total Revenue</p>
            <p className="text-white text-3xl font-bold">{stats.revenue.toFixed(2)} ETB</p>
          </div>
        </div>
      </div>

      {/* Quick Actions Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Add Product Card */}
        <div
          onClick={() => navigate('/dashboard/products/add')}
          className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer border-2 border-gray-100"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-500"></div>
          <div className="relative z-10">
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <Plus className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Add Product</h3>
            <p className="text-gray-600 mb-4">Create a new product listing for your store</p>
            <div className="flex items-center text-green-600 font-semibold group-hover:gap-3 transition-all duration-300">
              Get Started
              <ArrowRight size={20} className="ml-2 group-hover:translate-x-2 transition-transform duration-300" />
            </div>
          </div>
        </div>

        {/* Manage Products Card */}
        <div
          onClick={() => navigate('/dashboard/products')}
          className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer border-2 border-gray-100"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-500"></div>
          <div className="relative z-10">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <Package className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Manage Products</h3>
            <p className="text-gray-600 mb-4">Edit, update, or remove existing products</p>
            <div className="flex items-center text-blue-600 font-semibold group-hover:gap-3 transition-all duration-300">
              View Products
              <ArrowRight size={20} className="ml-2 group-hover:translate-x-2 transition-transform duration-300" />
            </div>
          </div>
        </div>

        {/* View Orders Card */}
        <div
          onClick={() => navigate('/dashboard/orders')}
          className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer border-2 border-gray-100"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-500"></div>
          <div className="relative z-10">
            <div className="bg-gradient-to-br from-purple-500 to-pink-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <ShoppingCart className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">View Orders</h3>
            <p className="text-gray-600 mb-4">Manage and track customer orders</p>
            <div className="flex items-center text-purple-600 font-semibold group-hover:gap-3 transition-all duration-300">
              View Orders
              <ArrowRight size={20} className="ml-2 group-hover:translate-x-2 transition-transform duration-300" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
