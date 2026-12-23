import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createProduct, updateProduct, getProducts } from '../services/api';
import { ArrowLeft, Save, Upload, X } from 'lucide-react';

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    name: { en: '', am: '' },
    price: '',
    category: '',
    stock: '',
    image: '',
    isOffer: false,
    offerPrice: '',
    description: { en: '', am: '' }
  });
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    if (isEdit) {
      loadProduct();
    }
  }, [id]);

  const loadProduct = async () => {
    try {
      const data = await getProducts();
      const products = data.products || data;
      const product = products.find(p => p._id === id);
      if (product) {
        setFormData(product);
        setImagePreview(product.image);
      }
    } catch (error) {
      console.error('Error loading product:', error);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result;
        setFormData({...formData, image: base64});
        setImagePreview(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setFormData({...formData, image: ''});
    setImagePreview('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isEdit) {
        await updateProduct(id, formData);
        alert('✅ Product updated successfully!');
      } else {
        await createProduct(formData);
        alert('✅ Product added successfully!');
      }
      navigate('/dashboard/products');
    } catch (error) {
      alert('❌ Error saving product: ' + (error.response?.data?.error || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button
        onClick={() => navigate('/dashboard/products')}
        className="flex items-center gap-2 text-gray-600 hover:text-green-600 mb-6 font-semibold transition-all duration-300 hover:scale-105"
      >
        <ArrowLeft size={20} />
        Back to Products
      </button>

      <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
        {isEdit ? 'Edit Product' : 'Add New Product'}
      </h1>
      <p className="text-gray-600 mb-8">Fill in the details below to {isEdit ? 'update' : 'create'} a product</p>

      <form onSubmit={handleSubmit} className="glass-card p-8 max-w-4xl">
        <div className="grid grid-cols-2 gap-6">
          <div className="col-span-2">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-2 h-8 bg-gradient-to-b from-green-500 to-emerald-600 rounded-full"></span>
              Product Names
            </h3>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Name (English) *
            </label>
            <input
              type="text"
              value={formData.name.en}
              onChange={(e) => setFormData({...formData, name: {...formData.name, en: e.target.value}})}
              className="input-field"
              placeholder="e.g., Fresh Bananas"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Name (Amharic) *
            </label>
            <input
              type="text"
              value={formData.name.am}
              onChange={(e) => setFormData({...formData, name: {...formData.name, am: e.target.value}})}
              className="input-field"
              placeholder="e.g., ምዝ"
              required
            />
          </div>

          <div className="col-span-2 mt-4">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-2 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full"></span>
              Pricing & Stock
            </h3>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Price (ETB) *
            </label>
            <input
              type="number"
              step="0.01"
              value={formData.price}
              onChange={(e) => setFormData({...formData, price: e.target.value})}
              className="input-field"
              placeholder="25.00"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Stock Quantity *
            </label>
            <input
              type="number"
              value={formData.stock}
              onChange={(e) => setFormData({...formData, stock: e.target.value})}
              className="input-field"
              placeholder="100"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Category *
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
              className="input-field"
              required
            >
              <option value="">Select category</option>
              <option value="produce">🥬 Fresh Produce</option>
              <option value="dairy">🥛 Dairy & Eggs</option>
              <option value="meat">🥩 Meat & Fish</option>
              <option value="bakery">🍞 Bakery</option>
              <option value="beverages">🥤 Beverages</option>
              <option value="snacks">🍿 Snacks</option>
              <option value="frozen">🧊 Frozen</option>
              <option value="household">🧽 Household</option>
            </select>
          </div>

          <div className="col-span-2">
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Product Image *
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center hover:border-green-500 transition-colors">
              {imagePreview ? (
                <div className="relative inline-block">
                  <img src={imagePreview} alt="Preview" className="w-48 h-48 object-cover rounded-xl" />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600 shadow-lg"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <label className="cursor-pointer">
                  <Upload className="mx-auto mb-2 text-gray-400" size={48} />
                  <p className="text-gray-600 font-semibold mb-1">Click to upload image</p>
                  <p className="text-sm text-gray-400">PNG, JPG up to 5MB</p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                    required={!isEdit}
                  />
                </label>
              )}
            </div>
          </div>

          <div className="col-span-2 mt-4">
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-2xl border-2 border-yellow-200">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isOffer}
                  onChange={(e) => setFormData({...formData, isOffer: e.target.checked})}
                  className="w-5 h-5 text-green-600 rounded focus:ring-2 focus:ring-green-500"
                />
                <span className="text-base font-bold text-gray-800">🎉 This product is on special offer</span>
              </label>
            </div>
          </div>

          {formData.isOffer && (
            <div className="col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Offer Price (ETB) *
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.offerPrice}
                onChange={(e) => setFormData({...formData, offerPrice: e.target.value})}
                className="input-field"
                placeholder="20.00"
              />
            </div>
          )}
        </div>

        <div className="mt-8 flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="btn-primary flex-1 flex items-center justify-center gap-2 shadow-2xl"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                Saving...
              </>
            ) : (
              <>
                <Save size={20} />
                {isEdit ? 'Update Product' : 'Add Product'}
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => navigate('/dashboard/products')}
            className="btn-secondary px-12"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
