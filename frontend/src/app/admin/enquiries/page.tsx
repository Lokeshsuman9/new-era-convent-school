'use client';

import React, { useState, useEffect } from 'react';
import { api } from '@/services/api';
import { Mail, CheckCircle, Clock, Trash, AlertCircle, Edit } from 'lucide-react';

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedEnquiry, setSelectedEnquiry] = useState<any>(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [status, setStatus] = useState('NEW');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const fetchEnquiries = async () => {
    setLoading(true);
    try {
      const response = await api.get('/cms/enquiries');
      if (response.status === 'success') {
        setEnquiries(response.data);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch enquiries.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const handleSelectEnquiry = (enq: any) => {
    setSelectedEnquiry(enq);
    setAdminNotes(enq.adminNotes || '');
    setStatus(enq.status || 'NEW');
    setSuccess(false);
  };

  const handleUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    try {
      const response = await api.put(`/cms/enquiries/${selectedEnquiry.id}`, {
        status,
        adminNotes,
      });

      if (response.status === 'success') {
        setSuccess(true);
        // Update local list
        setEnquiries((prev) =>
          prev.map((e) => (e.id === selectedEnquiry.id ? response.data : e))
        );
        setSelectedEnquiry(response.data);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to update enquiry status.');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[50vh] flex-col space-y-2">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xxs text-slate-500 font-medium">Loading form submissions...</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in-up">
      {/* Table List */}
      <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between">
        <div>
          <div className="p-6 border-b border-slate-100">
            <h3 className="font-extrabold text-slate-800 text-sm tracking-tight uppercase">Submitted Enquiries</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase">
                  <th className="p-4">Sender</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {enquiries.map((enq) => (
                  <tr
                    key={enq.id}
                    className={`hover:bg-slate-50/50 cursor-pointer transition-colors ${
                      selectedEnquiry?.id === enq.id ? 'bg-primary/5' : ''
                    }`}
                    onClick={() => handleSelectEnquiry(enq)}
                  >
                    <td className="p-4">
                      <div className="font-bold text-slate-800">{enq.name}</div>
                      <div className="text-slate-400 text-xxs">{enq.phone}</div>
                    </td>
                    <td className="p-4">
                      <span className="bg-slate-100 text-slate-600 text-xxs font-bold px-2 py-0.5 rounded-full uppercase">
                        {enq.type}
                      </span>
                    </td>
                    <td className="p-4">
                      <span
                        className={`text-xxs font-bold px-2.5 py-0.5 rounded-full ${
                          enq.status === 'NEW'
                            ? 'bg-amber-100 text-amber-800'
                            : enq.status === 'READ'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {enq.status}
                      </span>
                    </td>
                    <td className="p-4 text-slate-400">
                      {new Date(enq.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Editor Details Panel */}
      <div className="lg:col-span-5 bg-white border border-slate-200/80 rounded-2xl shadow-sm p-6 flex flex-col justify-between">
        {selectedEnquiry ? (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="font-extrabold text-slate-800 text-base">Enquiry Details</h3>
              <span className="text-slate-400 text-xxs">Submitted: {new Date(selectedEnquiry.createdAt).toLocaleString()}</span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-slate-400 font-bold uppercase block text-xxs">From:</span>
                <span className="font-bold text-slate-800">{selectedEnquiry.name}</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-slate-400 font-bold uppercase block text-xxs">Phone:</span>
                  <a href={`tel:${selectedEnquiry.phone}`} className="text-primary hover:underline font-bold">
                    {selectedEnquiry.phone}
                  </a>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase block text-xxs">Email:</span>
                  {selectedEnquiry.email ? (
                    <a href={`mailto:${selectedEnquiry.email}`} className="text-primary hover:underline font-bold">
                      {selectedEnquiry.email}
                    </a>
                  ) : (
                    <span className="text-slate-400 italic">Not provided</span>
                  )}
                </div>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase block text-xxs">Subject:</span>
                <span className="font-semibold text-slate-700">{selectedEnquiry.subject || 'General Enquiry'}</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/50">
                <span className="text-slate-400 font-bold uppercase block text-xxs mb-1">Message Content:</span>
                <p className="text-slate-700 leading-relaxed whitespace-pre-line">{selectedEnquiry.message}</p>
              </div>
            </div>

            <form onSubmit={handleUpdateStatus} className="space-y-4 border-t border-slate-100 pt-6">
              {success && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-lg flex items-center space-x-2 text-xxs">
                  <CheckCircle size={14} className="text-emerald-500 shrink-0" />
                  <span>Enquiry records updated successfully.</span>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Update Enquiry Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                >
                  <option value="NEW">NEW</option>
                  <option value="READ">READ</option>
                  <option value="REPLIED">REPLIED</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Administrative Notes</label>
                <textarea
                  rows={4}
                  placeholder="Record parent callback dates, action taken, etc..."
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white py-2 rounded-md font-bold text-xs hover:bg-primary-hover shadow-sm transition-colors"
              >
                Save Updates
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-20 text-slate-500 text-xs">
            Select an enquiry from the list to view details and update tracking records.
          </div>
        )}
      </div>
    </div>
  );
}
