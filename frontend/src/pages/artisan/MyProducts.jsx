// ============================================================================
// Artisan My Products Page
// Inventory management table, stock level controller & product deletion
// ============================================================================

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PlusCircle,
  Edit2,
  Trash2,
  Package,
  Plus,
  Minus,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { formatPrice } from '../../utils/formatters';

export const MyProducts = () => {
  const { user, artisan } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);

  const fetchMyProducts = async () => {
    try {
      const res = await api.get('/products');
      if (res.data.success) {
        const artisanId = artisan?.id || user?.artisan?.id;
        const myItems = res.data.products.filter(p => p.artisan_id === artisanId);
        setProducts(myItems);
      }
    } catch (err) {
      console.error('Error fetching artisan products:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyProducts();
  }, [artisan, user]);

  const handleStockChange = async (productId, newStock) => {
    if (newStock < 0) return;
    try {
      const res = await api.put(`/products/${productId}`, { stock: newStock });
      if (res.data.success) {
        setProducts(prev => prev.map(p => p.id === productId ? { ...p, stock: newStock } : p));
      }
    } catch (err) {
      console.error('Error updating stock:', err);
    }
  };

  const handleDelete = async (productId) => {
    if (!window.confirm('Are you sure you want to remove this handcrafted creation from your active store?')) {
      return;
    }

    try {
      const res = await api.delete(`/products/${productId}`);
      if (res.data.success) {
        setProducts(prev => prev.filter(p => p.id !== productId));
        setNotice('Product removed from active catalog.');
        setTimeout(() => setNotice(null), 3000);
      }
    } catch (err) {
      console.error('Error deleting product:', err);
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-stone-200 gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-terracotta-600 block mb-1">
            Studio Inventory
          </span>
          <h1 className="text-3xl font-bold font-serif text-stone-900">
            My Listed Handicrafts ({products.length})
          </h1>
        </div>

        <Link
          to="/artisan/products/add"
          className="px-5 py-2.5 rounded-2xl bg-terracotta-600 text-white font-bold text-xs hover:bg-terracotta-700 shadow-md flex items-center space-x-2 self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add New Product</span>
        </Link>
      </div>

      {notice && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-semibold flex items-center">
          <CheckCircle className="w-4 h-4 mr-2 text-emerald-600" />
          {notice}
        </div>
      )}

      {/* Products Table */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 text-stone-500 uppercase tracking-wider font-semibold border-b border-stone-200">
              <tr>
                <th className="py-4 px-6">Creation</th>
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6">Price</th>
                <th className="py-4 px-6">Stock Status</th>
                <th className="py-4 px-6">Est. Time</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-stone-700">
              {products.length > 0 ? (
                products.map((product) => (
                  <tr key={product.id} className="hover:bg-stone-50/60 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-3.5">
                        <img
                          src={product.image_url}
                          alt={product.name}
                          className="w-12 h-12 rounded-xl object-cover bg-stone-100 flex-shrink-0"
                        />
                        <div className="truncate max-w-xs">
                          <span className="font-bold text-stone-900 block truncate">{product.name}</span>
                          <span className="text-[11px] text-stone-400 italic truncate block">{product.material}</span>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-6 font-medium">
                      {product.category_name}
                    </td>

                    <td className="py-4 px-6 font-serif font-bold text-stone-900">
                      {formatPrice(product.price)}
                    </td>

                    {/* Stock Controller */}
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleStockChange(product.id, product.stock - 1)}
                          className="p-1 rounded-lg border border-stone-200 text-stone-500 hover:bg-stone-100"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-bold w-6 text-center">{product.stock}</span>
                        <button
                          onClick={() => handleStockChange(product.id, product.stock + 1)}
                          className="p-1 rounded-lg border border-stone-200 text-stone-500 hover:bg-stone-100"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </td>

                    <td className="py-4 px-6 text-stone-500">
                      {product.production_time || '3-5 days'}
                    </td>

                    <td className="py-4 px-6 text-right space-x-2">
                      <Link
                        to={`/artisan/products/edit/${product.id}`}
                        className="inline-p-1.5 text-stone-600 hover:text-terracotta-600 transition-colors"
                        title="Edit Product"
                      >
                        <Edit2 className="w-4 h-4 inline" />
                      </Link>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="p-1.5 text-stone-400 hover:text-red-600 transition-colors"
                        title="Delete Product"
                      >
                        <Trash2 className="w-4 h-4 inline" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-stone-400">
                    You haven't listed any handcrafted creations yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default MyProducts;
