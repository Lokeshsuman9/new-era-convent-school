'use client';

import React, { useState, useEffect } from 'react';
import { api, getMediaUrl } from '@/services/api';
import { Trash, Edit, CheckCircle, AlertCircle, Plus, Eye } from 'lucide-react';
import Link from 'next/link';

export default function AdminNewsPage() {
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editorOpen, setEditorOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<any>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    summary: '',
    content: '',
    featuredImage: '',
    category: 'General',
    tags: '',
    status: 'DRAFT',
  });

  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const fetchNews = async () => {
    setLoading(true);
    try {
      const response = await api.get('/cms/news?limit=100');
      if (response.status === 'success') {
        setNews(response.data);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch news articles.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const handleOpenAdd = () => {
    setSelectedArticle(null);
    setFormData({
      title: '',
      summary: '',
      content: '',
      featuredImage: '',
      category: 'General',
      tags: '',
      status: 'DRAFT',
    });
    setError('');
    setSuccess(false);
    setEditorOpen(true);
  };

  const handleOpenEdit = (article: any) => {
    setSelectedArticle(article);
    setFormData({
      title: article.title,
      summary: article.summary,
      content: article.content,
      featuredImage: article.featuredImage,
      category: article.category,
      tags: article.tags || '',
      status: article.status,
    });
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
      setFormData((prev) => ({ ...prev, featuredImage: data.data.url }));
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
      if (!formData.title || !formData.summary || !formData.content || !formData.featuredImage) {
        throw new Error('Please fill in all required fields.');
      }

      let res;
      if (selectedArticle) {
        // Edit
        res = await api.put(`/cms/news/${selectedArticle.id}`, formData);
      } else {
        // Create
        res = await api.post('/cms/news', formData);
      }

      if (res.status === 'success') {
        setSuccess(true);
        setEditorOpen(false);
        fetchNews();
      }
    } catch (err: any) {
      setError(err.message || 'Failed to save news article.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this news article? This action is permanent.')) return;

    try {
      const res = await api.delete(`/cms/news/${id}`);
      if (res.status === 'success') {
        setNews((prev) => prev.filter((item) => item.id !== id));
      }
    } catch (err: any) {
      alert(err.message || 'Failed to delete news article.');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[50vh] flex-col space-y-2">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xxs text-slate-500 font-medium">Loading news bulletin...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">News Catalog</span>
        <button
          onClick={handleOpenAdd}
          className="bg-primary text-white py-2 px-4 rounded-md text-xs font-bold flex items-center space-x-1.5 hover:bg-primary-hover shadow-sm transition-colors"
        >
          <Plus size={14} />
          <span>Add News Article</span>
        </button>
      </div>

      {/* Grid List */}
      <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase">
                <th className="p-4">Article</th>
                <th className="p-4">Category</th>
                <th className="p-4">Status</th>
                <th className="p-4">Published Date</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {news.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50">
                  <td className="p-4 flex items-center space-x-3">
                    <img
                      src={getMediaUrl(item.featuredImage)}
                      alt={item.title}
                      className="w-12 h-12 object-cover rounded-md bg-slate-100 border border-slate-200"
                    />
                    <div>
                      <div className="font-bold text-slate-800 line-clamp-1">{item.title}</div>
                      <div className="text-slate-400 text-xxs line-clamp-1">{item.summary}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="bg-slate-100 text-slate-600 text-xxs font-bold px-2 py-0.5 rounded-full uppercase">
                      {item.category}
                    </span>
                  </td>
                  <td className="p-4">
                    <span
                      className={`text-xxs font-bold px-2.5 py-0.5 rounded-full ${
                        item.status === 'PUBLISHED'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4 text-slate-400">
                    {item.publishedAt ? new Date(item.publishedAt).toLocaleDateString() : 'Draft'}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-center space-x-2">
                      <button
                        onClick={() => handleOpenEdit(item)}
                        className="text-slate-500 hover:text-primary p-1.5 rounded-full hover:bg-slate-100"
                        title="Edit"
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="text-slate-500 hover:text-red-600 p-1.5 rounded-full hover:bg-slate-100"
                        title="Delete"
                      >
                        <Trash size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Editor Modal Overlay */}
      {editorOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-3xl shadow-2xl p-6 relative">
            <button
              onClick={() => setEditorOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 text-xl font-bold"
            >
              ×
            </button>
            <h3 className="font-extrabold text-slate-800 text-lg border-b border-slate-100 pb-3 mb-6">
              {selectedArticle ? 'Edit News Article' : 'Create News Article'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-rose-50 border border-rose-200 text-rose-800 p-3 rounded-lg flex items-center space-x-2 text-xxs">
                  <AlertCircle size={14} className="text-rose-500 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="space-y-1">
                <label htmlFor="title" className="text-xs font-bold text-slate-700 block">
                  Article Title <span className="text-rose-500">*</span>
                </label>
                <input
                  id="title"
                  type="text"
                  required
                  placeholder="e.g. Science Olympiad Winners Announcement"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="summary" className="text-xs font-bold text-slate-700 block">
                  Short Summary / Subtitle <span className="text-rose-500">*</span>
                </label>
                <input
                  id="summary"
                  type="text"
                  required
                  placeholder="A brief 1-sentence descriptor of the news piece..."
                  value={formData.summary}
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="category" className="text-xs font-bold text-slate-700 block">
                    Category
                  </label>
                  <select
                    id="category"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                  >
                    <option value="General">General</option>
                    <option value="Admissions">Admissions</option>
                    <option value="Sports">Sports</option>
                    <option value="Academics">Academics</option>
                    <option value="Events">Events</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label htmlFor="status" className="text-xs font-bold text-slate-700 block">
                    Status
                  </label>
                  <select
                    id="status"
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                  >
                    <option value="DRAFT">DRAFT</option>
                    <option value="PUBLISHED">PUBLISHED</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">
                  Featured Image <span className="text-rose-500">*</span>
                </label>
                <div className="flex items-center space-x-3 mt-1.5">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="featured-image-file"
                  />
                  <label
                    htmlFor="featured-image-file"
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-2 px-4 rounded-md cursor-pointer border border-slate-300"
                  >
                    Upload Image File
                  </label>
                  {formData.featuredImage && (
                    <span className="text-slate-400 text-xxs font-semibold truncate max-w-[200px]">
                      {formData.featuredImage.split('/').pop()}
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="content" className="text-xs font-bold text-slate-700 block">
                  Article Body Content <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="content"
                  required
                  rows={8}
                  placeholder="Detailed news article body content..."
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800 font-sans leading-relaxed"
                ></textarea>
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
                  {formLoading ? 'Saving changes...' : 'Save Article'}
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
