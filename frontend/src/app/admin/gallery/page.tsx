'use client';

import React, { useState, useEffect } from 'react';
import { api, getMediaUrl } from '@/services/api';
import { Trash, CheckCircle, AlertCircle, Plus, Eye, Image as ImageIcon, Video } from 'lucide-react';

export default function AdminGalleryPage() {
  const [gallery, setGallery] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editorOpen, setEditorOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    category: 'Events',
    type: 'IMAGE',
    url: '',
    imageUrl: '',
  });

  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const fetchGallery = async () => {
    setLoading(true);
    try {
      const response = await api.get('/cms/gallery');
      if (response.status === 'success') {
        setGallery(response.data);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch gallery items.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const handleOpenAdd = () => {
    setFormData({
      title: '',
      category: 'Events',
      type: 'IMAGE',
      url: '',
      imageUrl: '',
    });
    setError('');
    setSuccess(false);
    setEditorOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFormLoading(true);
    setError('');
    try {
      const data = await api.upload(file);
      setFormData((prev) => ({
        ...prev,
        url: data.data.url,
        imageUrl: data.data.url,
      }));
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
      if (!formData.title || !formData.url || !formData.imageUrl) {
        throw new Error('Please fill in required fields and upload the image.');
      }

      const res = await api.post('/cms/gallery', formData);

      if (res.status === 'success') {
        setSuccess(true);
        setEditorOpen(false);
        fetchGallery();
      }
    } catch (err: any) {
      setError(err.message || 'Failed to add gallery item.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this gallery item?')) return;

    try {
      const res = await api.delete(`/cms/gallery/${id}`);
      if (res.status === 'success') {
        setGallery((prev) => prev.filter((item) => item.id !== id));
      }
    } catch (err: any) {
      alert(err.message || 'Failed to delete gallery item.');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[50vh] flex-col space-y-2">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xxs text-slate-500 font-medium">Loading school gallery...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Gallery Catalog</span>
        <button
          onClick={handleOpenAdd}
          className="bg-primary text-white py-2 px-4 rounded-md text-xs font-bold flex items-center space-x-1.5 hover:bg-primary-hover shadow-sm transition-colors"
        >
          <Plus size={14} />
          <span>Add Media Item</span>
        </button>
      </div>

      {/* Grid items list */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {gallery.map((item) => (
          <div key={item.id} className="group bg-white rounded-xl overflow-hidden border border-slate-200/60 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="h-40 w-full bg-slate-100 relative">
              <img
                src={getMediaUrl(item.imageUrl)}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 right-2 flex space-x-1">
                <span className="bg-slate-900/80 backdrop-blur-sm text-white font-bold text-xxs px-2 py-0.5 rounded-md uppercase">
                  {item.category}
                </span>
              </div>
            </div>
            <div className="p-4 flex justify-between items-center bg-slate-50/50">
              <div className="truncate flex-grow mr-2">
                <div className="font-bold text-slate-800 text-xs truncate flex items-center space-x-1">
                  {item.type === 'IMAGE' ? (
                    <ImageIcon size={12} className="text-slate-400 shrink-0" />
                  ) : (
                    <Video size={12} className="text-slate-400 shrink-0" />
                  )}
                  <span>{item.title}</span>
                </div>
              </div>
              <button
                onClick={() => handleDelete(item.id)}
                className="text-slate-400 hover:text-red-600 p-1.5 rounded-full hover:bg-slate-200/50 shrink-0"
                title="Delete"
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
              Add School Media Item
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-rose-50 border border-rose-200 text-rose-800 p-3 rounded-lg flex items-center space-x-2 text-xxs">
                  <AlertCircle size={14} className="text-rose-500 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Science Fair Presentation Day"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                  >
                    <option value="Academics">Academics</option>
                    <option value="Sports">Sports</option>
                    <option value="Celebrations">Celebrations</option>
                    <option value="Events">Events</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Media Format</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                  >
                    <option value="IMAGE">IMAGE</option>
                    <option value="VIDEO">VIDEO (YouTube Link)</option>
                  </select>
                </div>
              </div>

              {formData.type === 'IMAGE' ? (
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Upload Image File *</label>
                  <div className="flex items-center space-x-3 mt-1.5">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="gallery-uploader"
                    />
                    <label
                      htmlFor="gallery-uploader"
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
              ) : (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">YouTube Embed / Watch Link *</label>
                    <input
                      type="url"
                      required
                      placeholder="e.g. https://www.youtube.com/watch?v=..."
                      value={formData.url}
                      onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">Video Thumbnail Image (URL or Upload) *</label>
                    <div className="flex items-center space-x-3 mt-1.5">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="video-thumbnail-uploader"
                      />
                      <label
                        htmlFor="video-thumbnail-uploader"
                        className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-2 px-4 rounded-md cursor-pointer border border-slate-300"
                      >
                        Upload Thumbnail
                      </label>
                      {formData.imageUrl && (
                        <span className="text-slate-400 text-xxs font-semibold truncate max-w-[150px]">
                          {formData.imageUrl.split('/').pop()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )}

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
                  {formLoading ? 'Adding...' : 'Add to Gallery'}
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
