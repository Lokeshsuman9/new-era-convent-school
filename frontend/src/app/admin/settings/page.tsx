'use client';

import React, { useState, useEffect } from 'react';
import { api } from '@/services/api';
import { Settings, CheckCircle, AlertCircle, Save } from 'lucide-react';

export default function AdminSettingsPage() {
  const [formData, setFormData] = useState<any>({
    school_name: '',
    school_address: '',
    school_phone: '',
    school_email: '',
    school_whatsapp: '',
    school_tagline: '',
    school_copyright: '',
    social_facebook: '',
    social_youtube: '',
    school_latitude: '',
    school_longitude: '',
    primary_color: '',
    secondary_color: '',
    accent_color: '',
  });

  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await api.get('/cms/settings');
        if (res.status === 'success') {
          setFormData(res.data);
        }
      } catch (err: any) {
        setError(err.message || 'Failed to load website settings.');
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    setError('');
    setSuccess(false);

    try {
      const res = await api.put('/cms/settings', formData);
      if (res.status === 'success') {
        setSuccess(true);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to save website settings.');
    } finally {
      setFormLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[50vh] flex-col space-y-2">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xxs text-slate-500 font-medium">Loading settings database...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in-up">
      <form onSubmit={handleSubmit} className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden p-6 md:p-8 space-y-6">
        <div className="border-b border-slate-100 pb-4 flex justify-between items-center">
          <div>
            <h3 className="font-extrabold text-slate-800 text-base">Global Configuration</h3>
            <p className="text-slate-400 text-xxs mt-0.5">Edit school branding information, addresses, coordinates and social links</p>
          </div>
          <button
            type="submit"
            disabled={formLoading}
            className="bg-primary text-white py-2 px-5 rounded-md text-xs font-bold flex items-center space-x-1.5 hover:bg-primary-hover shadow-sm transition-colors disabled:bg-slate-300"
          >
            <Save size={14} />
            <span>{formLoading ? 'Saving config...' : 'Save Settings'}</span>
          </button>
        </div>

        {success && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl flex items-start space-x-3 text-xs">
            <CheckCircle size={16} className="text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Configuration Saved!</p>
              <p className="mt-1 font-medium">Branding and settings records successfully flushed and updated inside database.</p>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-xl flex items-start space-x-3 text-xs">
            <AlertCircle size={16} className="text-rose-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Error Updating Config</p>
              <p className="mt-1">{error}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          {/* School Details */}
          <div className="space-y-4">
            <h4 className="font-bold text-slate-800 border-l-2 border-accent pl-2 text-sm uppercase">School Branding</h4>
            
            <div className="space-y-1">
              <label className="font-bold text-slate-700 block">School Name</label>
              <input
                type="text"
                required
                value={formData.school_name}
                onChange={(e) => setFormData({ ...formData, school_name: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 focus:outline-none focus:border-primary text-slate-800"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700 block">Tagline / Motto</label>
              <input
                type="text"
                value={formData.school_tagline}
                onChange={(e) => setFormData({ ...formData, school_tagline: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 focus:outline-none focus:border-primary text-slate-800"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700 block">Copyright text</label>
              <input
                type="text"
                value={formData.school_copyright}
                onChange={(e) => setFormData({ ...formData, school_copyright: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 focus:outline-none focus:border-primary text-slate-800"
              />
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="font-bold text-slate-800 border-l-2 border-accent pl-2 text-sm uppercase">Official Contacts</h4>
            
            <div className="space-y-1">
              <label className="font-bold text-slate-700 block">Phone Number</label>
              <input
                type="text"
                value={formData.school_phone}
                onChange={(e) => setFormData({ ...formData, school_phone: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 focus:outline-none focus:border-primary text-slate-800"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700 block">Email Address</label>
              <input
                type="email"
                value={formData.school_email}
                onChange={(e) => setFormData({ ...formData, school_email: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 focus:outline-none focus:border-primary text-slate-800"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700 block">WhatsApp Number (e.g. 919460000000)</label>
              <input
                type="text"
                value={formData.school_whatsapp}
                onChange={(e) => setFormData({ ...formData, school_whatsapp: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 focus:outline-none focus:border-primary text-slate-800"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs border-t border-slate-100 pt-6">
          {/* Address & Coords */}
          <div className="space-y-4">
            <h4 className="font-bold text-slate-800 border-l-2 border-accent pl-2 text-sm uppercase">Campus Location</h4>
            
            <div className="space-y-1">
              <label className="font-bold text-slate-700 block">Office Address</label>
              <textarea
                rows={3}
                value={formData.school_address}
                onChange={(e) => setFormData({ ...formData, school_address: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 focus:outline-none focus:border-primary text-slate-800"
              ></textarea>
            </div>
          </div>

          {/* Social Connections */}
          <div className="space-y-4">
            <h4 className="font-bold text-slate-800 border-l-2 border-accent pl-2 text-sm uppercase">Social Networks</h4>
            
            <div className="space-y-1">
              <label className="font-bold text-slate-700 block">Facebook Page Link</label>
              <input
                type="text"
                value={formData.social_facebook}
                onChange={(e) => setFormData({ ...formData, social_facebook: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 focus:outline-none focus:border-primary text-slate-800"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700 block">YouTube Channel Link</label>
              <input
                type="text"
                value={formData.social_youtube}
                onChange={(e) => setFormData({ ...formData, social_youtube: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 focus:outline-none focus:border-primary text-slate-800"
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
