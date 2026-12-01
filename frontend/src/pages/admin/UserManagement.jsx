// ============================================================================
// Admin User Management Page
// Directory of registered customer, artisan, and administrator accounts
// ============================================================================

import React, { useEffect, useState } from 'react';
import { Users, Mail, Phone, Calendar, Search } from 'lucide-react';
import api from '../../services/api';
import { formatDate } from '../../utils/formatters';

export const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/users')
      .then(res => {
        if (res.data.success) {
          setUsers(res.data.users);
        }
      })
      .catch(err => console.error('Error fetching admin users:', err))
      .finally(() => setLoading(false));
  }, []);

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-stone-200 gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-forest-700 block mb-1">
            Access Control
          </span>
          <h1 className="text-3xl font-bold font-serif text-stone-900">
            User Directory ({users.length})
          </h1>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-stone-300 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-forest-600 shadow-sm"
          />
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-2.5" />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 text-stone-500 uppercase tracking-wider font-semibold border-b border-stone-200">
              <tr>
                <th className="py-4 px-6">User Name</th>
                <th className="py-4 px-6">Email Address</th>
                <th className="py-4 px-6">Contact Phone</th>
                <th className="py-4 px-6">Account Tier</th>
                <th className="py-4 px-6 text-right">Registration Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-stone-700">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-stone-50/60 transition-colors">
                  <td className="py-4 px-6 font-bold text-stone-900">
                    {user.name}
                  </td>

                  <td className="py-4 px-6 text-stone-600 font-mono text-[11px]">
                    {user.email}
                  </td>

                  <td className="py-4 px-6 text-stone-500">
                    {user.phone || 'N/A'}
                  </td>

                  <td className="py-4 px-6">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                      user.role === 'admin'
                        ? 'bg-purple-50 text-purple-700 border-purple-200'
                        : user.role === 'artisan'
                        ? 'bg-terracotta-50 text-terracotta-700 border-terracotta-200'
                        : 'bg-stone-100 text-stone-700 border-stone-200'
                    }`}>
                      {user.role}
                    </span>
                  </td>

                  <td className="py-4 px-6 text-right text-stone-400">
                    {formatDate(user.created_at)}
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

export default UserManagement;
