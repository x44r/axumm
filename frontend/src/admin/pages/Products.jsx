import { useState, useEffect } from 'react';
import { getProducts, deleteProduct } from '../services/api';
import { Plus, Edit, Trash2, Package, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data.products || data);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
      await deleteProduct(id);
      setProducts(products.filter(p => p.id !== id));
      alert('✅ Product deleted successfully!');
    } catch (error) {
      alert('❌ Error deleting product');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-10 h-10 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
            Products
          </h1>
          <p className="text-gray-600">Manage your store inventory</p>
        </div>
        <button
          onClick={() => navigate('/dashboard/products/add')}
          className="btn-primary flex items-center gap-2 shadow-2xl"
        >
          <Plus size={20} />
          Add Product
        </button>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#FAF7F2]">
                <th className="px-6 py-4 text-left text-xs font-bold tracking-widest uppercase text-[#2C1810]/50">Artifact</th>
                <th className="px-6 py-4 text-left text-xs font-bold tracking-widest uppercase text-[#2C1810]/50">Origin / Age</th>
                <th className="px-6 py-4 text-left text-xs font-bold tracking-widest uppercase text-[#2C1810]/50">Price</th>
                <th className="px-6 py-4 text-left text-xs font-bold tracking-widest uppercase text-[#2C1810]/50">Condition</th>
                <th className="px-6 py-4 text-left text-xs font-bold tracking-widest uppercase text-[#2C1810]/50">Stock</th>
                <th className="px-6 py-4 text-right text-xs font-bold tracking-widest uppercase text-[#2C1810]/50">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-16 text-center">
                    <Package size={64} className="mx-auto mb-4 text-gray-300" />
                    <p className="text-gray-500 text-lg font-medium">No products found</p>
                    <p className="text-gray-400 text-sm mt-2">Add your first product to get started!</p>
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id} className="hover:bg-[#FAF7F2] transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-[#F0EAE0] rounded-lg overflow-hidden flex-shrink-0">
                          {product.image
                            ? <img src={product.image} alt={product.name_en} className="w-full h-full object-cover" />
                            : <Package className="text-[#D4AF37] m-auto mt-3" size={20} />}
                        </div>
                        <div>
                          <div className="font-serif text-[#2C1810] font-semibold">{product.name_en}</div>
                          <div className="text-xs text-[#2C1810]/40 capitalize">{product.category?.replace('-', ' ')}</div>
                          {product.is_sample && <span className="text-[10px] bg-[#D4AF37]/15 text-[#B8962E] border border-[#D4AF37]/30 px-1.5 py-0.5 rounded">Sample</span>}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-[#2C1810]">{product.origin || '—'}</div>
                      <div className="text-xs text-[#2C1810]/40">{product.age || '—'}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-serif text-[#2C1810] font-semibold">{product.price?.toLocaleString()} ETB</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                        product.condition === 'Excellent' ? 'bg-green-100 text-green-700' :
                        product.condition === 'Good'      ? 'bg-blue-100 text-blue-700' :
                        product.condition === 'Fair'      ? 'bg-amber-100 text-amber-700' :
                        product.condition === 'Restored'  ? 'bg-purple-100 text-purple-700' :
                        'bg-gray-100 text-gray-500'
                      }`}>{product.condition || '—'}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                        product.stock > 2 ? 'bg-green-100 text-green-700' :
                        product.stock > 0 ? 'bg-amber-100 text-amber-700' :
                        'bg-red-100 text-red-700'
                      }`}>{product.stock} {product.stock === 1 ? 'piece' : 'pieces'}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => navigate(`/dashboard/products/edit/${product.id}`)}
                          className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300 hover:scale-110 shadow-lg"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="p-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:from-red-600 hover:to-red-700 transition-all duration-300 hover:scale-110 shadow-lg"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
