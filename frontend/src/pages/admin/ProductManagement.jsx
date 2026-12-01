// ============================================================================
// Admin Product Moderation Page
// Platform catalog moderation, content policy enforcement, and listing removal
// ============================================================================

import React, { useEffect, useState } from 'react';
import { Package, Trash2, Search, CheckCircle } from 'lucide-react';
import api from '../../services/api';
import { formatPrice } from '../../utils/formatters';

export const ProductManagement = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products?limit=50');
      if (res.data.success) {
        setProducts(res.data.products);
      }
    } catch (err) {
      console.error('Error fetching admin products:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (productId) => {
    if (!window.confirm('Are you sure you want to administratively remove this product?')) {
      return;
    }

    try {
      const res = await api.delete(`/admin/products/${productId}`);
      if (res.data.success) {
        setProducts(prev => prev.filter(p => p.id !== productId));
        setNotice('Listing removed successfully by admin moderation.');
        setTimeout(() => setNotice(null), 3000);
      }
    } catch (err) {
      console.error('Error moderating product:', err);
    }
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.artisan_name?.toLowerCase().includes(search.toLowerCase()) ||
    p.category_name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-stone-200 gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-forest-700 block mb-1">
            Content Moderation
          </span>
          <h1 className="text-3xl font-bold font-serif text-stone-900">
            Handicraft Listings ({products.length})
          </h1>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            placeholder="Search listings..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-stone-300 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-forest-600 shadow-sm"
          />
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-2.5" />
        </div>
      </div>

      {notice && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-semibold flex items-center">
          <CheckCircle className="w-4 h-4 mr-2 text-emerald-600" />
          {notice}
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 text-stone-500 uppercase tracking-wider font-semibold border-b border-stone-200">
              <tr>
                <th className="py-4 px-6">Product</th>
                <th className="py-4 px-6">Artisan</th>
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6">Price</th>
                <th className="py-4 px-6">Stock</th>
                <th className="py-4 px-6 text-right">Moderation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-stone-700">
              {filteredProducts.map((p) => (
                <tr key={p.id} className="hover:bg-stone-50/60 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-3">
                      <img
                        src={p.image_url}
                        alt={p.name}
                        className="w-10 h-10 rounded-xl object-cover bg-stone-100"
                      />
                      <span className="font-bold text-stone-900 truncate max-w-xs">{p.name}</span>
                    </div>
                  </td>

                  <td className="py-4 px-6 font-semibold text-terracotta-700">
                    {p.artisan_name}
                  </td>

                  <td className="py-4 px-6 text-stone-600">
                    {p.category_name}
                  </td>

                  <td className="py-4 px-6 font-serif font-bold text-stone-900">
                    {formatPrice(p.price)}
                  </td>

                  <td className="py-4 px-6 font-semibold">
                    {p.stock} units
                  </td>

                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="p-1.5 text-stone-400 hover:text-red-600 transition-colors"
                      title="Remove Listing"
                    >
                      <Trash2 className="w-4 h-4 inline" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default ProductManagement;
