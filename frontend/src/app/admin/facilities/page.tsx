'use client';

import React, { useState, useEffect } from 'react';
import { api, getMediaUrl } from '@/services/api';
import { Trash, Edit, CheckCircle, AlertCircle, Plus, Sparkles } from 'lucide-react';

export default function AdminFacilitiesPage() {
  const [facilities, setFacilities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    featuresInput: '',
    imageUrl: '',
    displayOrder: 0,
  });

  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const fetchFacilities = async () => {
    setLoading(true);
    try {
      const response = await api.get('/cms/facilities');
      if (response.status === 'success') {
        // Parse features field in case it is double stringified inside JSON
        const parsed = response.data.map((f: any) => {
          let feats = [];
          if (typeof f.features === 'string') {
            try {
              feats = JSON.parse(f.features);
            } catch (e) {
              feats = f.features.split(',');
            }
          } else if (Array.isArray(f.features)) {
            feats = f.features;
          }
          return { ...f, features: feats };
        });
        setFacilities(parsed);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch facilities.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFacilities();
  }, []);

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData({
      title: '',
      description: '',
      featuresInput: '',
      imageUrl: '',
      displayOrder: facilities.length + 1,
    });
    setError('');
    setSuccess(false);
    setEditorOpen(true);
  };

  const handleOpenEdit = (fac: any) => {
    setFormData({
      title: fac.title || '',
      description: fac.description || '',
      featuresInput: fac.features ? fac.features.join(', ') : '',
      imageUrl: fac.imageUrl || '',
      displayOrder: fac.displayOrder || 0,
    });
    setEditingId(fac.id);
    setError('');
    setSuccess(false);
    setEditorOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFormLoading(true);
    setError('');
    try {
      const data = await api.upload(file);
      setFormData((prev) => ({ ...prev, imageUrl: data.data.url }));
    } catch (err: any) {
      setError(err.message || 'Image upload failed.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    setError('');
    setSuccess(false);

    try {
      if (!formData.title || !formData.description || !formData.imageUrl) {
        throw new Error('Please fill in required fields and upload the image.');
      }

      // Convert comma-separated features to array
      const featuresArray = formData.featuresInput
        .split(',')
        .map((f) => f.trim())
        .filter((f) => f.length > 0);

      const payload = {
        title: formData.title,
        description: formData.description,
        features: featuresArray,
        imageUrl: formData.imageUrl,
        displayOrder: formData.displayOrder,
      };

      let res;
      if (editingId) {
        res = await api.put(`/cms/facilities/${editingId}`, payload);
      } else {
        res = await api.post('/cms/facilities', payload);
      }

      if (res.status === 'success') {
        setSuccess(true);
        setEditorOpen(false);
        fetchFacilities();
      }
    } catch (err: any) {
      setError(err.message || 'Failed to save facility.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this facility record?')) return;

    try {
      const res = await api.delete(`/cms/facilities/${id}`);
      if (res.status === 'success') {
        setFacilities((prev) => prev.filter((item) => item.id !== id));
      }
    } catch (err: any) {
      alert(err.message || 'Failed to delete facility.');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[50vh] flex-col space-y-2">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xxs text-slate-500 font-medium">Loading facilities...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
        <div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Campus Facilities CMS</span>
          <p className="text-slate-400 text-xxs mt-0.5">Manage lab listings, sports fields, classrooms and highlights.</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="bg-primary text-white py-2 px-4 rounded-md text-xs font-bold flex items-center space-x-1.5 hover:bg-primary-hover shadow-sm transition-colors"
        >
          <Plus size={14} />
          <span>Add Facility Unit</span>
        </button>
      </div>

      {/* Facilities Grid list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {facilities.map((fac) => (
          <div key={fac.id} className="bg-white border border-slate-200/60 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="h-44 w-full bg-slate-100 relative">
                <img
                  src={getMediaUrl(fac.imageUrl)}
                  alt={fac.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-4">
                <h4 className="font-extrabold text-slate-800 text-base">{fac.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">{fac.description}</p>
                
                {fac.features && fac.features.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {fac.features.map((feat: string, idx: number) => (
                      <span key={idx} className="bg-slate-100 text-slate-600 text-xxs font-semibold px-2 py-0.5 rounded">
                        {feat}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="p-3 bg-slate-50/50 border-t border-slate-100 flex justify-end space-x-2">
              <button
                onClick={() => handleOpenEdit(fac)}
                className="text-slate-400 hover:text-primary p-1.5 rounded-full hover:bg-slate-200/50"
                title="Edit Details"
              >
                <Edit size={14} />
              </button>
              <button
                onClick={() => handleDelete(fac.id)}
                className="text-slate-400 hover:text-red-600 p-1.5 rounded-full hover:bg-slate-200/50"
                title="Delete Facility"
              >
                <Trash size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Editor Modal */}
      {editorOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl p-6 relative">
              <button
                onClick={() => setEditorOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 text-xl font-bold"
              >
                ×
              </button>
              <h3 className="font-extrabold text-slate-800 text-lg border-b border-slate-100 pb-3 mb-6">
                {editingId ? 'Edit Facility Unit' : 'Create Facility Unit'}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="bg-rose-50 border border-rose-200 text-rose-800 p-3 rounded-lg flex items-center space-x-2 text-xxs">
                    <AlertCircle size={14} className="text-rose-500 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Facility Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Physics & Chemistry Lab"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Description *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Provide details regarding tools, equipment, seating capacity..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800 leading-relaxed"
                  ></textarea>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Features / Highlights (Comma separated list)</label>
                  <input
                    type="text"
                    placeholder="e.g. Safety Outfitting, Microscope Station, 1:1 Computer Ratio"
                    value={formData.featuresInput}
                    onChange={(e) => setFormData({ ...formData, featuresInput: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">Display Order</label>
                    <input
                      type="number"
                      value={formData.displayOrder}
                      onChange={(e) => setFormData({ ...formData, displayOrder: parseInt(e.target.value, 10) || 0 })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">Upload Facility Image *</label>
                    <div className="flex items-center space-x-3 mt-1.5">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        id="facility-photo-file"
                      />
                      <label
                        htmlFor="facility-photo-file"
                        className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-2 px-4 rounded-md cursor-pointer border border-slate-300"
                      >
                        Choose Image File
                      </label>
                      {formData.imageUrl && (
                        <span className="text-slate-400 text-xxs font-semibold truncate max-w-[150px]">
                          {formData.imageUrl.split('/').pop()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setEditorOpen(false)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 px-4 rounded-md text-xs font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={formLoading}
                    className="bg-primary text-white py-2 px-5 rounded-md text-xs font-bold hover:bg-primary-hover shadow-sm"
                  >
                    {formLoading ? 'Saving...' : editingId ? 'Save Changes' : 'Save Facility'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
