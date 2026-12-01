// ============================================================================
// Artisan Edit Product Page
// Updates pricing, stock, craft materials, and descriptions
// ============================================================================

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Edit2, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';
import api from '../../services/api';

export const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [material, setMaterial] = useState('');
  const [stock, setStock] = useState(10);
  const [productionTime, setProductionTime] = useState('3-5 days');
  const [imageUrl, setImageUrl] = useState('');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([
      api.get('/categories'),
      api.get(`/products/${id}`)
    ])
      .then(([catRes, prodRes]) => {
        if (catRes.data.success) setCategories(catRes.data.categories);
        if (prodRes.data.success) {
          const p = prodRes.data.product;
          setName(p.name);
          setCategoryId(p.category_id);
          setDescription(p.description);
          setPrice(p.price);
          setMaterial(p.material);
          setStock(p.stock);
          setProductionTime(p.production_time || '3-5 days');
          setImageUrl(p.image_url);
        }
      })
      .catch(err => console.error('Error loading product details:', err))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      name,
      category_id: categoryId,
      description,
      price: Number(price),
      material,
      stock: Number(stock),
      production_time: productionTime,
      image_url: imageUrl
    };

    try {
      const res = await api.put(`/products/${id}`, payload);
      if (res.data.success) {
        navigate('/artisan/products');
      } else {
        setError(res.data.message);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error updating product.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-12 text-center text-xs text-stone-500">Loading product information...</div>;
  }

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
            Edit Product Information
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
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
          <div>
            <label className="block font-semibold text-stone-700 mb-1.5">Product Title</label>
            <input
              type="text"
              required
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
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
          <div>
            <label className="block font-semibold text-stone-700 mb-1.5">Price (₹ INR)</label>
            <input
              type="number"
              required
              min="1"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-stone-700 mb-1.5">Raw Material</label>
            <input
              type="text"
              required
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
              className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-stone-700 mb-1.5">Available Stock</label>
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

        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1.5">Cultural Description</label>
          <textarea
            rows={4}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
          />
        </div>

        <div className="space-y-2 text-xs">
          <label className="block font-semibold text-stone-700">Image URL</label>
          <input
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
          />
        </div>

        <div className="pt-4 border-t border-stone-100 flex items-center justify-end space-x-3">
          <Link
            to="/artisan/products"
            className="px-6 py-3 rounded-2xl border border-stone-300 text-stone-700 font-semibold text-xs hover:bg-stone-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={saving}
            className="px-8 py-3 rounded-2xl bg-terracotta-600 text-white font-bold text-xs hover:bg-terracotta-700 shadow-md transition-all flex items-center space-x-2"
          >
            <Edit2 className="w-4 h-4" />
            <span>{saving ? 'Updating...' : 'Save Modifications'}</span>
          </button>
        </div>

      </form>

    </div>
  );
};

export default EditProduct;
