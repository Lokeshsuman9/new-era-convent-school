'use client';

import React, { useState, useEffect } from 'react';
import { api, getMediaUrl } from '@/services/api';
import { Save, AlertCircle, CheckCircle, Upload } from 'lucide-react';

export default function AdminHomepageCMS() {
  const [activeTab, setActiveTab] = useState<'hero' | 'principal' | 'chairman'>('hero');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [formLoading, setFormLoading] = useState(false);

  // Homepage States
  const [heroData, setHeroData] = useState({
    title: '',
    subtitle: '',
    description: '',
    primaryButtonText: '',
    primaryButtonLink: '',
    secondaryButtonText: '',
    secondaryButtonLink: '',
    bannerUrl: '',
  });

  const [principalData, setPrincipalData] = useState({
    title: '',
    subtitle: '',
    name: '',
    message: '',
    photoUrl: '',
  });

  const [chairmanData, setChairmanData] = useState({
    title: '',
    subtitle: '',
    name: '',
    message: '',
    photoUrl: '',
  });

  const fetchHomepageData = async () => {
    setLoading(true);
    try {
      const res = await api.get('/cms/homepage');
      if (res.status === 'success' && res.data.length > 0) {
        res.data.forEach((sec: any) => {
          if (sec.sectionName === 'hero') {
            setHeroData({
              title: sec.title || '',
              subtitle: sec.subtitle || '',
              description: sec.content?.description || '',
              primaryButtonText: sec.content?.primaryButtonText || '',
              primaryButtonLink: sec.content?.primaryButtonLink || '',
              secondaryButtonText: sec.content?.secondaryButtonText || '',
              secondaryButtonLink: sec.content?.secondaryButtonLink || '',
              bannerUrl: sec.content?.bannerUrl || '',
            });
          } else if (sec.sectionName === 'principal_message') {
            setPrincipalData({
              title: sec.title || '',
              subtitle: sec.subtitle || '',
              name: sec.content?.name || '',
              message: sec.content?.message || '',
              photoUrl: sec.content?.photoUrl || '',
            });
          } else if (sec.sectionName === 'chairman_message') {
            setChairmanData({
              title: sec.title || '',
              subtitle: sec.subtitle || '',
              name: sec.content?.name || '',
              message: sec.content?.message || '',
              photoUrl: sec.content?.photoUrl || '',
            });
          }
        });
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load homepage sections.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHomepageData();
  }, []);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, target: 'hero' | 'principal' | 'chairman') => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFormLoading(true);
    setError('');
    try {
      const res = await api.upload(file);
      const url = res.data.url;
      if (target === 'hero') {
        setHeroData((prev) => ({ ...prev, bannerUrl: url }));
      } else if (target === 'principal') {
        setPrincipalData((prev) => ({ ...prev, photoUrl: url }));
      } else if (target === 'chairman') {
        setChairmanData((prev) => ({ ...prev, photoUrl: url }));
      }
    } catch (err: any) {
      setError(err.message || 'Image upload failed.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    setError('');
    setSuccess(false);

    try {
      let sectionName = '';
      let payload: any = {};

      if (activeTab === 'hero') {
        sectionName = 'hero';
        payload = {
          title: heroData.title,
          subtitle: heroData.subtitle,
          content: {
            description: heroData.description,
            primaryButtonText: heroData.primaryButtonText,
            primaryButtonLink: heroData.primaryButtonLink,
            secondaryButtonText: heroData.secondaryButtonText,
            secondaryButtonLink: heroData.secondaryButtonLink,
            bannerUrl: heroData.bannerUrl,
          },
        };
      } else if (activeTab === 'principal') {
        sectionName = 'principal_message';
        payload = {
          title: principalData.title,
          subtitle: principalData.subtitle,
          content: {
            name: principalData.name,
            message: principalData.message,
            photoUrl: principalData.photoUrl,
          },
        };
      } else if (activeTab === 'chairman') {
        sectionName = 'chairman_message';
        payload = {
          title: chairmanData.title,
          subtitle: chairmanData.subtitle,
          content: {
            name: chairmanData.name,
            message: chairmanData.message,
            photoUrl: chairmanData.photoUrl,
          },
        };
      }

      const res = await api.put(`/cms/homepage/${sectionName}`, payload);
      if (res.status === 'success') {
        setSuccess(true);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to update homepage section.');
    } finally {
      setFormLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[50vh] flex-col space-y-2">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xxs text-slate-500 font-medium">Loading sections configuration...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in-up">
      {/* Title */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm flex justify-between items-center">
        <div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Homepage Sections Manager</span>
          <p className="text-slate-400 text-xxs mt-0.5">Customize Hero banners, Leader profiles, and call-to-actions.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-slate-200">
        <button
          onClick={() => { setActiveTab('hero'); setSuccess(false); setError(''); }}
          className={`pb-3 px-4 text-xs font-bold transition-all ${
            activeTab === 'hero'
              ? 'border-b-2 border-primary text-primary'
              : 'text-slate-400 hover:text-slate-700'
          }`}
        >
          Hero Banner
        </button>
        <button
          onClick={() => { setActiveTab('principal'); setSuccess(false); setError(''); }}
          className={`pb-3 px-4 text-xs font-bold transition-all ${
            activeTab === 'principal'
              ? 'border-b-2 border-primary text-primary'
              : 'text-slate-400 hover:text-slate-700'
          }`}
        >
          Principal Message
        </button>
        <button
          onClick={() => { setActiveTab('chairman'); setSuccess(false); setError(''); }}
          className={`pb-3 px-4 text-xs font-bold transition-all ${
            activeTab === 'chairman'
              ? 'border-b-2 border-primary text-primary'
              : 'text-slate-400 hover:text-slate-700'
          }`}
        >
          Chairman Message
        </button>
      </div>

      <form onSubmit={handleSave} className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden p-6 md:p-8 space-y-6">
        {success && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl flex items-start space-x-3 text-xs">
            <CheckCircle size={16} className="text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Homepage Section Saved!</p>
              <p className="mt-1 font-medium">Your changes have been updated in the database and are now live on the website.</p>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-xl flex items-start space-x-3 text-xs">
            <AlertCircle size={16} className="text-rose-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Error Saving Section</p>
              <p className="mt-1 font-medium">{error}</p>
            </div>
          </div>
        )}

        {/* Tab content: Hero Banner */}
        {activeTab === 'hero' && (
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Hero Title *</label>
              <input
                type="text"
                required
                value={heroData.title}
                onChange={(e) => setHeroData({ ...heroData, title: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800 font-medium"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Hero Subtitle *</label>
              <input
                type="text"
                required
                value={heroData.subtitle}
                onChange={(e) => setHeroData({ ...heroData, subtitle: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Hero Description *</label>
              <textarea
                rows={3}
                required
                value={heroData.description}
                onChange={(e) => setHeroData({ ...heroData, description: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800 leading-relaxed"
              ></textarea>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Primary Button Text</label>
                <input
                  type="text"
                  value={heroData.primaryButtonText}
                  onChange={(e) => setHeroData({ ...heroData, primaryButtonText: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Primary Button Link</label>
                <input
                  type="text"
                  value={heroData.primaryButtonLink}
                  onChange={(e) => setHeroData({ ...heroData, primaryButtonLink: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Secondary Button Text</label>
                <input
                  type="text"
                  value={heroData.secondaryButtonText}
                  onChange={(e) => setHeroData({ ...heroData, secondaryButtonText: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Secondary Button Link</label>
                <input
                  type="text"
                  value={heroData.secondaryButtonLink}
                  onChange={(e) => setHeroData({ ...heroData, secondaryButtonLink: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Banner Background Image</label>
              <div className="flex items-center space-x-4 mt-2">
                <img
                  src={getMediaUrl(heroData.bannerUrl)}
                  alt="Hero Preview"
                  className="w-32 h-20 object-cover rounded-lg border border-slate-200 bg-slate-50 shadow-sm"
                />
                <div className="space-y-1.5">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, 'hero')}
                    className="hidden"
                    id="hero-banner-uploader"
                  />
                  <label
                    htmlFor="hero-banner-uploader"
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-2 px-4 rounded-md cursor-pointer border border-slate-300 flex items-center space-x-1.5"
                  >
                    <Upload size={12} />
                    <span>Upload New Banner</span>
                  </label>
                  <p className="text-slate-400 text-xxs">Recommended: Landscape photo 1920x1080</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab content: Principal Message */}
        {activeTab === 'principal' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Title *</label>
                <input
                  type="text"
                  required
                  value={principalData.title}
                  onChange={(e) => setPrincipalData({ ...principalData, title: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Subtitle *</label>
                <input
                  type="text"
                  required
                  value={principalData.subtitle}
                  onChange={(e) => setPrincipalData({ ...principalData, subtitle: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Principal Name *</label>
              <input
                type="text"
                required
                value={principalData.name}
                onChange={(e) => setPrincipalData({ ...principalData, name: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Message Content *</label>
              <textarea
                rows={5}
                required
                value={principalData.message}
                onChange={(e) => setPrincipalData({ ...principalData, message: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800 leading-relaxed"
              ></textarea>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Principal Photo</label>
              <div className="flex items-center space-x-4 mt-2">
                <img
                  src={getMediaUrl(principalData.photoUrl)}
                  alt="Principal Preview"
                  className="w-24 h-24 object-cover rounded-lg border border-slate-200 bg-slate-50 shadow-sm"
                />
                <div className="space-y-1.5">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, 'principal')}
                    className="hidden"
                    id="principal-photo-uploader"
                  />
                  <label
                    htmlFor="principal-photo-uploader"
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-2 px-4 rounded-md cursor-pointer border border-slate-300 flex items-center space-x-1.5"
                  >
                    <Upload size={12} />
                    <span>Upload New Photo</span>
                  </label>
                  <p className="text-slate-400 text-xxs">Recommended: Square format portrait 400x400</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab content: Chairman Message */}
        {activeTab === 'chairman' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Title *</label>
                <input
                  type="text"
                  required
                  value={chairmanData.title}
                  onChange={(e) => setChairmanData({ ...chairmanData, title: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Subtitle *</label>
                <input
                  type="text"
                  required
                  value={chairmanData.subtitle}
                  onChange={(e) => setChairmanData({ ...chairmanData, subtitle: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Chairman Name *</label>
              <input
                type="text"
                required
                value={chairmanData.name}
                onChange={(e) => setChairmanData({ ...chairmanData, name: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Message Content *</label>
              <textarea
                rows={5}
                required
                value={chairmanData.message}
                onChange={(e) => setChairmanData({ ...chairmanData, message: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800 leading-relaxed"
              ></textarea>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Chairman Photo</label>
              <div className="flex items-center space-x-4 mt-2">
                <img
                  src={getMediaUrl(chairmanData.photoUrl)}
                  alt="Chairman Preview"
                  className="w-24 h-24 object-cover rounded-lg border border-slate-200 bg-slate-50 shadow-sm"
                />
                <div className="space-y-1.5">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, 'chairman')}
                    className="hidden"
                    id="chairman-photo-uploader"
                  />
                  <label
                    htmlFor="chairman-photo-uploader"
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-2 px-4 rounded-md cursor-pointer border border-slate-300 flex items-center space-x-1.5"
                  >
                    <Upload size={12} />
                    <span>Upload New Photo</span>
                  </label>
                  <p className="text-slate-400 text-xxs">Recommended: Square format portrait 400x400</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action button */}
        <div className="pt-6 border-t border-slate-100 flex justify-end">
          <button
            type="submit"
            disabled={formLoading}
            className="bg-primary text-white py-2.5 px-6 rounded-md text-xs font-bold flex items-center space-x-1.5 hover:bg-primary-hover shadow-sm transition-colors disabled:bg-slate-300"
          >
            <Save size={14} />
            <span>{formLoading ? 'Saving...' : 'Save Section Details'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
