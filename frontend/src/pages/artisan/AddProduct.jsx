// ============================================================================
// Artisan Add Product Page
// Creation form with live photo preview, category mapping & stock definition
// ============================================================================

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { PlusCircle, Image, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export const AddProduct = () => {
  const { artisan } = useAuth();
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [material, setMaterial] = useState('');
  const [stock, setStock] = useState(10);
  const [productionTime, setProductionTime] = useState('3-5 days');
  const [craftType, setCraftType] = useState(artisan?.craft_type || 'Traditional Handicraft');
  const [imageUrl, setImageUrl] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get('/categories')
      .then(res => {
        if (res.data.success) {
          setCategories(res.data.categories);
          if (res.data.categories.length > 0) {
            setCategoryId(res.data.categories[0].id);
          }
        }
      })
      .catch(err => console.error('Error fetching categories:', err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const payload = {
      name,
      category_id: categoryId,
      description,
      price: Number(price),
      material,
      stock: Number(stock),
      production_time: productionTime,
      craft_type: craftType,
      image_url: imageUrl || '/images/products/bamboo-basket.jpg'
    };

    try {
      const res = await api.post('/products', payload);
      if (res.data.success) {
        navigate('/artisan/products');
      } else {
        setError(res.data.message);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error listing product. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-6 border-b border-stone-200">
        <div>
          <Link to="/artisan/products" className="inline-flex items-center text-xs text-stone-500 hover:text-terracotta-600 mb-1">
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            Back to My Products
          </Link>
          <h1 className="text-3xl font-bold font-serif text-stone-900">
            List a New Handmade Creation
          </h1>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-craft space-y-6">
        
        {/* Name & Category */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
          <div>
            <label className="block font-semibold text-stone-700 mb-1.5">Product Title</label>
            <input
              type="text"
              required
              placeholder="e.g. Handwoven Bamboo Fruit Basket"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-stone-700 mb-1.5">Craft Category</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Pricing, Material, Stock */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
          <div>
            <label className="block font-semibold text-stone-700 mb-1.5">Price (₹ INR)</label>
            <input
              type="number"
              required
              min="1"
              placeholder="650"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-stone-700 mb-1.5">Raw Material Used</label>
            <input
              type="text"
              required
              placeholder="e.g. Treated Forest Bamboo"
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
              className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-stone-700 mb-1.5">Stock Ready for Dispatch</label>
            <input
              type="number"
              required
              min="0"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
            />
          </div>
        </div>

        {/* Craft Type & Production Time */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
          <div>
            <label className="block font-semibold text-stone-700 mb-1.5">Traditional Craft Technique</label>
            <input
              type="text"
              value={craftType}
              onChange={(e) => setCraftType(e.target.value)}
              className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-stone-700 mb-1.5">Estimated Handcrafting Time</label>
            <input
              type="text"
              placeholder="e.g. 3-5 days"
              value={productionTime}
              onChange={(e) => setProductionTime(e.target.value)}
              className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1.5">Cultural Description & Story</label>
          <textarea
            rows={4}
            required
            placeholder="Describe the craft history, durability, utility, and traditional technique..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
          />
        </div>

        {/* Image URL & Live Preview */}
        <div className="space-y-3">
          <label className="block text-xs font-semibold text-stone-700">Product Photograph URL</label>
          <input
            type="url"
            placeholder="https://images.unsplash.com/photo-..."
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
          />
          <span className="text-[11px] text-stone-400 block">
            Provide a direct image URL or use our free placeholder asset.
          </span>

          {imageUrl && (
            <div className="w-32 h-32 rounded-2xl overflow-hidden border-2 border-stone-200 mt-2 bg-stone-100">
              <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-4 border-t border-stone-100 flex items-center justify-end space-x-3">
          <Link
            to="/artisan/products"
            className="px-6 py-3 rounded-2xl border border-stone-300 text-stone-700 font-semibold text-xs hover:bg-stone-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3 rounded-2xl bg-terracotta-600 text-white font-bold text-xs hover:bg-terracotta-700 shadow-md transition-all flex items-center space-x-2"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{loading ? 'Publishing...' : 'Publish to Catalog'}</span>
          </button>
        </div>

      </form>

    </div>
  );
};

export default AddProduct;
