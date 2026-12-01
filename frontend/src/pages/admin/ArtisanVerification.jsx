// ============================================================================
// Admin Artisan Verification Page
// Review artisan workshop credentials, approve or reject applications
// ============================================================================

import React, { useEffect, useState } from 'react';
import { CheckCircle, XCircle, Clock, MapPin, Award, Store } from 'lucide-react';
import api from '../../services/api';

export const ArtisanVerification = () => {
  const [artisans, setArtisans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchArtisans = async () => {
    try {
      const res = await api.get('/admin/artisans');
      if (res.data.success) {
        setArtisans(res.data.artisans);
      }
    } catch (err) {
      console.error('Error fetching admin artisans:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArtisans();
  }, []);

  const handleApprove = async (id) => {
    setUpdatingId(id);
    try {
      const res = await api.put(`/admin/artisans/${id}/approve`);
      if (res.data.success) {
        setArtisans(prev => prev.map(a => a.id === id ? { ...a, verification_status: 'approved' } : a));
      }
    } catch (err) {
      console.error('Error approving artisan:', err);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleReject = async (id) => {
    setUpdatingId(id);
    try {
      const res = await api.put(`/admin/artisans/${id}/reject`);
      if (res.data.success) {
        setArtisans(prev => prev.map(a => a.id === id ? { ...a, verification_status: 'rejected' } : a));
      }
    } catch (err) {
      console.error('Error rejecting artisan:', err);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="pb-6 border-b border-stone-200">
        <span className="text-xs font-bold uppercase tracking-wider text-forest-700 block mb-1">
          KYC & Guild Accreditation
        </span>
        <h1 className="text-3xl font-bold font-serif text-stone-900">
          Artisan Verification Queue ({artisans.length})
        </h1>
        <p className="text-stone-500 text-xs mt-1">
          Review authentic traditional handicraft lineage and grant verified workshop credentials.
        </p>
      </div>

      {/* Artisans Table */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 text-stone-500 uppercase tracking-wider font-semibold border-b border-stone-200">
              <tr>
                <th className="py-4 px-6">Artisan / Workshop</th>
                <th className="py-4 px-6">Craft Discipline</th>
                <th className="py-4 px-6">Location</th>
                <th className="py-4 px-6">Lineage Exp</th>
                <th className="py-4 px-6">Verification Status</th>
                <th className="py-4 px-6 text-right">KYC Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-stone-700">
              {artisans.map((artisan) => (
                <tr key={artisan.id} className="hover:bg-stone-50/60 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-3.5">
                      <img
                        src={artisan.profile_image}
                        alt={artisan.name}
                        className="w-10 h-10 rounded-xl object-cover border border-stone-200"
                      />
                      <span className="font-bold text-stone-900">{artisan.name}</span>
                    </div>
                  </td>

                  <td className="py-4 px-6 font-semibold text-terracotta-700">
                    {artisan.craft_type}
                  </td>

                  <td className="py-4 px-6 text-stone-500">
                    {artisan.location}
                  </td>

                  <td className="py-4 px-6">
                    <span className="inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-md bg-stone-100 text-stone-700">
                      <Award className="w-3 h-3 mr-1 text-stone-500" />
                      {artisan.experience} yrs
                    </span>
                  </td>

                  {/* Status Badge */}
                  <td className="py-4 px-6">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                      artisan.verification_status === 'approved'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : artisan.verification_status === 'rejected'
                        ? 'bg-red-50 text-red-700 border-red-200'
                        : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}>
                      {artisan.verification_status}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-6 text-right space-x-2">
                    {artisan.verification_status !== 'approved' && (
                      <button
                        disabled={updatingId === artisan.id}
                        onClick={() => handleApprove(artisan.id)}
                        className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition-all shadow-xs"
                      >
                        Approve
                      </button>
                    )}
                    {artisan.verification_status !== 'rejected' && (
                      <button
                        disabled={updatingId === artisan.id}
                        onClick={() => handleReject(artisan.id)}
                        className="px-3 py-1.5 rounded-xl bg-red-100 text-red-700 font-bold text-xs hover:bg-red-200 transition-all"
                      >
                        Reject
                      </button>
                    )}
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

export default ArtisanVerification;
