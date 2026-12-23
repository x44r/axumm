import { useState, useEffect } from 'react';
import { getProducts, updateProduct } from '../services/api';
import { AlertTriangle, CheckCircle, Package, Save, RefreshCw } from 'lucide-react';

const STOCK_LOW = 3;
const STOCK_OUT = 0;

function badge(stock) {
  if (stock <= STOCK_OUT) return { label: 'Out of Stock', cls: 'bg-red-100 text-red-700' };
  if (stock <= STOCK_LOW) return { label: 'Low Stock',    cls: 'bg-amber-100 text-amber-700' };
  return                         { label: 'In Stock',     cls: 'bg-green-100 text-green-700' };
}

export default function Inventory() {
  const [products, setProducts] = useState([]);
  const [edits, setEdits]       = useState({});   // { id: newStockValue }
  const [saving, setSaving]     = useState({});
  const [filter, setFilter]     = useState('all'); // all | low | out
  const [loading, setLoading]   = useState(true);

  useEffect(() => { load(); }, []);

  const load = async () => {
    setLoading(true);
    try { setProducts(await getProducts()); } catch (e) { console.error(e); }
    setLoading(false);
  };

  const handleEdit = (id, val) => {
    const n = parseInt(val, 10);
    setEdits(prev => ({ ...prev, [id]: isNaN(n) ? '' : Math.max(0, n) }));
  };

  const handleSave = async (product) => {
    const newStock = edits[product.id];
    if (newStock === '' || newStock === undefined) return;
    setSaving(prev => ({ ...prev, [product.id]: true }));
    try {
      await updateProduct(product.id, { ...product, stock: newStock });
      setProducts(prev => prev.map(p => p.id === product.id ? { ...p, stock: newStock } : p));
      setEdits(prev => { const e = { ...prev }; delete e[product.id]; return e; });
    } catch (e) { console.error(e); }
    setSaving(prev => ({ ...prev, [product.id]: false }));
  };

  const filtered = products.filter(p => {
    if (filter === 'low') return p.stock > STOCK_OUT && p.stock <= STOCK_LOW;
    if (filter === 'out') return p.stock <= STOCK_OUT;
    return true;
  });

  const lowCount = products.filter(p => p.stock > STOCK_OUT && p.stock <= STOCK_LOW).length;
  const outCount = products.filter(p => p.stock <= STOCK_OUT).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-[#2C1810] p-8">
        <p className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] mb-2">Stock Control</p>
        <h1 className="font-serif text-3xl text-white">Inventory Management</h1>
        <p className="text-white/40 text-sm mt-1">Monitor and update stock levels for all artifacts</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white border border-[#E8DDD0] p-5 flex items-center gap-4">
          <Package className="text-[#D4AF37]" size={28} />
          <div>
            <p className="text-xs tracking-widest uppercase text-[#2C1810]/40">Total Items</p>
            <p className="font-serif text-2xl text-[#2C1810]">{products.length}</p>
          </div>
        </div>
        <div className="bg-amber-50 border border-amber-200 p-5 flex items-center gap-4 cursor-pointer" onClick={() => setFilter(f => f === 'low' ? 'all' : 'low')}>
          <AlertTriangle className="text-amber-600" size={28} />
          <div>
            <p className="text-xs tracking-widest uppercase text-amber-600/70">Low Stock</p>
            <p className="font-serif text-2xl text-amber-700">{lowCount}</p>
          </div>
        </div>
        <div className="bg-red-50 border border-red-200 p-5 flex items-center gap-4 cursor-pointer" onClick={() => setFilter(f => f === 'out' ? 'all' : 'out')}>
          <AlertTriangle className="text-red-500" size={28} />
          <div>
            <p className="text-xs tracking-widest uppercase text-red-500/70">Out of Stock</p>
            <p className="font-serif text-2xl text-red-600">{outCount}</p>
          </div>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2">
        {[['all','All'],['low','Low Stock'],['out','Out of Stock']].map(([val, label]) => (
          <button key={val} onClick={() => setFilter(val)}
            className={`px-4 py-2 text-xs tracking-widest uppercase font-bold border transition-all ${
              filter === val ? 'bg-[#2C1810] text-[#D4AF37] border-[#2C1810]' : 'border-[#E8DDD0] text-[#2C1810]/50 hover:border-[#2C1810]'
            }`}>
            {label}
          </button>
        ))}
        <button onClick={load} className="ml-auto flex items-center gap-2 px-4 py-2 text-xs tracking-widest uppercase font-bold border border-[#E8DDD0] text-[#2C1810]/50 hover:border-[#2C1810] transition-all">
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      {/* Table */}
      {loading ? (
        <p className="text-center text-[#2C1810]/30 text-sm tracking-widest uppercase py-16">Loading…</p>
      ) : filtered.length === 0 ? (
        <div className="bg-white border border-[#E8DDD0] p-16 text-center">
          <CheckCircle className="text-green-400 mx-auto mb-3" size={32} />
          <p className="text-[#2C1810]/40 text-sm tracking-widest uppercase">No items in this category</p>
        </div>
      ) : (
        <div className="bg-white border border-[#E8DDD0] overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[#FAF7F2] border-b border-[#E8DDD0]">
              <tr>
                <th className="text-left px-6 py-4 text-[10px] tracking-widest uppercase text-[#2C1810]/40 font-bold">Artifact</th>
                <th className="text-left px-6 py-4 text-[10px] tracking-widest uppercase text-[#2C1810]/40 font-bold">Category</th>
                <th className="text-center px-6 py-4 text-[10px] tracking-widest uppercase text-[#2C1810]/40 font-bold">Status</th>
                <th className="text-center px-6 py-4 text-[10px] tracking-widest uppercase text-[#2C1810]/40 font-bold">Stock</th>
                <th className="text-center px-6 py-4 text-[10px] tracking-widest uppercase text-[#2C1810]/40 font-bold">Update</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8DDD0]">
              {filtered.map(product => {
                const { label, cls } = badge(product.stock);
                const editVal = edits[product.id];
                const isDirty = editVal !== undefined && editVal !== product.stock;
                return (
                  <tr key={product.id} className="hover:bg-[#FAF7F2] transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {product.image && (
                          <img src={product.image} alt="" className="w-10 h-10 object-cover border border-[#E8DDD0]" />
                        )}
                        <div>
                          <p className="font-semibold text-[#2C1810]">{product.name_en}</p>
                          <p className="text-xs text-[#2C1810]/40">{product.name_am}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[#2C1810]/60 capitalize">{product.category}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-3 py-1 text-[10px] tracking-widest uppercase font-bold rounded-full ${cls}`}>
                        {label}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <input
                        type="number"
                        min="0"
                        value={editVal !== undefined ? editVal : product.stock}
                        onChange={e => handleEdit(product.id, e.target.value)}
                        className="w-20 text-center border border-[#E8DDD0] px-2 py-1.5 text-[#2C1810] focus:outline-none focus:border-[#D4AF37] font-semibold"
                      />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleSave(product)}
                        disabled={!isDirty || saving[product.id]}
                        className={`flex items-center gap-1.5 mx-auto px-4 py-2 text-[10px] tracking-widest uppercase font-bold transition-all ${
                          isDirty
                            ? 'bg-[#2C1810] text-[#D4AF37] hover:bg-[#4A3728]'
                            : 'bg-[#E8DDD0] text-[#2C1810]/30 cursor-not-allowed'
                        }`}
                      >
                        <Save size={12} />
                        {saving[product.id] ? 'Saving…' : 'Save'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
