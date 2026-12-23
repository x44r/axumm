import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createProduct, updateProduct, getProducts } from '../services/api';
import { ArrowLeft, Save, Upload, X, Image } from 'lucide-react';

const CATEGORIES = [
  { value: 'pottery',      label: '🏺 Pottery' },
  { value: 'jewelry',      label: '💍 Jewelry' },
  { value: 'textiles',     label: '🧵 Textiles' },
  { value: 'wood-carvings',label: '🪵 Wood Carvings' },
  { value: 'religious-art',label: '✝️ Religious Art' },
  { value: 'coins',        label: '🪙 Coins' },
];

const CONDITIONS = ['Excellent', 'Good', 'Fair', 'Restored'];

const REGIONS = [
  'East Africa',
  'Northern Ethiopia',
  'Southern Ethiopia',
  'Western Ethiopia',
  'Central Ethiopia',
  'Horn of Africa',
];

const inputCls = (err) =>
  `w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-600 transition-all font-medium text-sm ${
    err ? 'border-red-400 bg-red-50' : 'border-[#E8DDD0] bg-white'
  }`;

const Field = ({ label, required, error, children, full }) => (
  <div className={full ? 'col-span-2' : ''}>
    <label className="block text-xs font-bold tracking-widest uppercase text-[#2C1810]/60 mb-2">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    {children}
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

const Section = ({ title, children }) => (
  <div className="bg-white border border-[#E8DDD0] rounded-xl p-6">
    <h3 className="font-serif text-lg text-[#2C1810] mb-5 pb-3 border-b border-[#E8DDD0] flex items-center gap-2">
      <span className="w-1 h-5 bg-[#D4AF37] rounded-full inline-block" />
      {title}
    </h3>
    <div className="grid grid-cols-2 gap-5">{children}</div>
  </div>
);

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [form, setForm] = useState({
    name: { en: '', am: '' },
    description: { en: '', am: '' },
    price: '',
    category: '',
    stock: '',
    image: '',
    origin: '',
    age: '',
    material: '',
    condition: 'Good',
    story: '',
    region: '',
    isSample: false,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState('');
  const [imageMode, setImageMode] = useState('url');

  useEffect(() => { if (isEdit) loadProduct(); }, [id]);

  const loadProduct = async () => {
    try {
      const data = await getProducts();
      const list = data.products || data;
      const p = list.find(x => x.id === id);
      if (p) {
        setForm({ ...p, price: p.price?.toString(), stock: p.stock?.toString() });
        setImagePreview(p.image || '');
      }
    } catch (e) { console.error(e); }
  };

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));
  const setNested = (key, sub, val) => setForm(f => ({ ...f, [key]: { ...f[key], [sub]: val } }));

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => { set('image', reader.result); setImagePreview(reader.result); };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const e = {};
    if (!form.name.en)    e.nameEn   = 'Required';
    if (!form.name.am)    e.nameAm   = 'Required';
    if (!form.price || isNaN(form.price)) e.price = 'Valid price required';
    if (!form.category)   e.category = 'Required';
    if (!form.stock || isNaN(form.stock)) e.stock = 'Valid stock required';
    if (!form.image)      e.image    = 'Image required';
    if (!form.origin)     e.origin   = 'Required';
    if (!form.age)        e.age      = 'Required';
    if (!form.material)   e.material = 'Required';
    if (!form.condition)  e.condition= 'Required';
    if (!form.region)     e.region   = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const payload = { ...form, price: parseFloat(form.price), stock: parseInt(form.stock) };
      if (isEdit) await updateProduct(id, payload);
      else        await createProduct(payload);
      navigate('/dashboard/products');
    } catch (err) {
      const msg = err.response?.data?.error || err.response?.data?.message || err.message || 'Unknown error';
      alert('Error saving: ' + msg + '\n\nStatus: ' + (err.response?.status || 'no response'));
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate('/dashboard/products')}
          className="p-2 hover:bg-[#F0EAE0] rounded-lg transition-colors text-[#2C1810]/60 hover:text-[#2C1810]">
          <ArrowLeft size={22} />
        </button>
        <div>
          <h1 className="font-serif text-3xl text-[#2C1810]">
            {isEdit ? 'Edit Artifact' : 'Add New Artifact'}
          </h1>
          <p className="text-xs tracking-widest uppercase text-[#2C1810]/40 mt-1">
            {isEdit ? 'Update artifact details' : 'Fill all required fields'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Names */}
        <Section title="Artifact Identity">
          <Field label="Name (English)" required error={errors.nameEn}>
            <input className={inputCls(errors.nameEn)} placeholder="e.g., Ancient Terracotta Vessel"
              value={form.name.en} onChange={e => setNested('name', 'en', e.target.value)} />
          </Field>
          <Field label="Name (Amharic)" required error={errors.nameAm}>
            <input className={inputCls(errors.nameAm)} placeholder="e.g., ጥንታዊ የሸክላ ዕቃ"
              value={form.name.am} onChange={e => setNested('name', 'am', e.target.value)} />
          </Field>
          <Field label="Category" required error={errors.category}>
            <select className={inputCls(errors.category)} value={form.category}
              onChange={e => set('category', e.target.value)}>
              <option value="">Select category</option>
              {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
          </Field>
          <Field label="Price (ETB)" required error={errors.price}>
            <input type="number" min="0" step="0.01" className={inputCls(errors.price)}
              placeholder="0.00" value={form.price} onChange={e => set('price', e.target.value)} />
          </Field>
          <Field label="Description (English)" full>
            <textarea rows={2} className={inputCls()} placeholder="Short description in English..."
              value={form.description?.en} onChange={e => setNested('description', 'en', e.target.value)} />
          </Field>
          <Field label="Description (Amharic)" full>
            <textarea rows={2} className={inputCls()} placeholder="አጭር መግለጫ..."
              value={form.description?.am} onChange={e => setNested('description', 'am', e.target.value)} />
          </Field>
        </Section>

        {/* Provenance */}
        <Section title="Provenance & Authentication">
          <Field label="Origin (City / Country)" required error={errors.origin}>
            <input className={inputCls(errors.origin)} placeholder="e.g., Axum, Ethiopia"
              value={form.origin} onChange={e => set('origin', e.target.value)} />
          </Field>
          <Field label="Region" required error={errors.region}>
            <select className={inputCls(errors.region)} value={form.region}
              onChange={e => set('region', e.target.value)}>
              <option value="">Select region</option>
              {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </Field>
          <Field label="Age / Period" required error={errors.age}>
            <input className={inputCls(errors.age)} placeholder="e.g., circa 400–600 AD"
              value={form.age} onChange={e => set('age', e.target.value)} />
          </Field>
          <Field label="Material" required error={errors.material}>
            <input className={inputCls(errors.material)} placeholder="e.g., Fired terracotta clay"
              value={form.material} onChange={e => set('material', e.target.value)} />
          </Field>
          <Field label="Condition" required error={errors.condition}>
            <select className={inputCls(errors.condition)} value={form.condition}
              onChange={e => set('condition', e.target.value)}>
              {CONDITIONS.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Stock Quantity" required error={errors.stock}>
            <input type="number" min="0" className={inputCls(errors.stock)} placeholder="1"
              value={form.stock} onChange={e => set('stock', e.target.value)} />
            {form.stock && (
              <p className={`text-xs mt-1 font-semibold ${
                parseInt(form.stock) === 0 ? 'text-red-500' :
                parseInt(form.stock) < 3  ? 'text-amber-500' : 'text-green-600'
              }`}>
                {parseInt(form.stock) === 0 ? '❌ Out of stock' :
                 parseInt(form.stock) < 3  ? '⚠️ Low stock' : '✅ Available'}
              </p>
            )}
          </Field>
          <Field label="The Story (Provenance narrative)" full>
            <textarea rows={4} className={inputCls()} placeholder="Describe the artifact's history, cultural significance, and how it was acquired..."
              value={form.story} onChange={e => set('story', e.target.value)} />
          </Field>
        </Section>

        {/* Image */}
        <Section title="Artifact Image">
          <div className="col-span-2">
            <div className="flex gap-3 mb-4">
              {['url', 'upload'].map(mode => (
                <button key={mode} type="button" onClick={() => setImageMode(mode)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold tracking-widest uppercase transition-all ${
                    imageMode === mode
                      ? 'bg-[#2C1810] text-[#D4AF37]'
                      : 'bg-[#F0EAE0] text-[#2C1810]/60 hover:bg-[#E8DDD0]'
                  }`}>
                  {mode === 'url' ? '🔗 Image URL' : '📁 Upload File'}
                </button>
              ))}
            </div>

            {imageMode === 'url' ? (
              <input type="url" className={inputCls(errors.image)}
                placeholder="https://example.com/artifact.jpg"
                value={form.image}
                onChange={e => { set('image', e.target.value); setImagePreview(e.target.value); }} />
            ) : (
              <label className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl cursor-pointer transition-colors ${
                errors.image ? 'border-red-400 bg-red-50' : 'border-[#E8DDD0] hover:border-[#D4AF37] hover:bg-[#FFF8F0]'
              }`}>
                <Upload size={24} className="text-[#2C1810]/30 mb-2" />
                <p className="text-sm text-[#2C1810]/50 font-medium">Click to upload</p>
                <p className="text-xs text-[#2C1810]/30">PNG, JPG up to 5MB</p>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            )}
            {errors.image && <p className="text-red-500 text-xs mt-1">{errors.image}</p>}

            {imagePreview && (
              <div className="mt-4 relative inline-block">
                <img src={imagePreview} alt="Preview"
                  className="w-40 h-40 object-cover rounded-xl border-2 border-[#D4AF37]/40 shadow-md"
                  onError={() => setImagePreview('')} />
                <button type="button"
                  onClick={() => { setImagePreview(''); set('image', ''); }}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 shadow">
                  <X size={12} />
                </button>
              </div>
            )}
          </div>
        </Section>

        {/* Sample toggle */}
        <div className="bg-[#FFF8F0] border border-[#D4AF37]/30 rounded-xl p-5 flex items-center justify-between">
          <div>
            <p className="font-serif text-[#2C1810] text-sm">Mark as Sample / Demo Piece</p>
            <p className="text-xs text-[#2C1810]/40 mt-0.5">Sample pieces show a "Sample" badge on the storefront</p>
          </div>
          <div className={`relative w-12 h-6 rounded-full cursor-pointer transition-colors ${form.isSample ? 'bg-[#D4AF37]' : 'bg-gray-300'}`}
            onClick={() => set('isSample', !form.isSample)}>
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.isSample ? 'translate-x-7' : 'translate-x-1'}`} />
          </div>
        </div>

        {/* Submit */}
        <div className="flex gap-4 pb-8">
          <button type="submit" disabled={loading}
            className="flex-1 bg-[#2C1810] text-[#D4AF37] font-bold py-4 rounded-xl hover:bg-[#3D2415] transition-all shadow-lg disabled:opacity-50 flex items-center justify-center gap-2 tracking-widest uppercase text-sm">
            {loading
              ? <><div className="w-4 h-4 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin" /> Saving…</>
              : <><Save size={18} /> {isEdit ? 'Update Artifact' : 'Add Artifact'}</>
            }
          </button>
          <button type="button" onClick={() => navigate('/dashboard/products')}
            className="px-10 py-4 bg-[#F0EAE0] text-[#2C1810] font-bold rounded-xl hover:bg-[#E8DDD0] transition-all text-sm">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
