'use client';

import React, { useState, useEffect } from 'react';
import { api } from '@/services/api';
import { Trash, Edit, CheckCircle, AlertCircle, Plus, BookOpen, ToggleLeft, ToggleRight } from 'lucide-react';
import Link from 'next/link';

export default function AdminPagesCMS() {
  const [pages, setPages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    content: '',
    showInHeader: true,
    showInFooter: true,
    displayOrder: 0,
  });

  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const fetchPages = async () => {
    setLoading(true);
    try {
      const response = await api.get('/cms/pages');
      if (response.status === 'success') {
        setPages(response.data);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch custom pages.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPages();
  }, []);

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData({
      title: '',
      slug: '',
      content: '',
      showInHeader: true,
      showInFooter: true,
      displayOrder: pages.length + 1,
    });
    setError('');
    setSuccess(false);
    setEditorOpen(true);
  };

  const handleOpenEdit = (page: any) => {
    setFormData({
      title: page.title || '',
      slug: page.slug || '',
      content: page.content || '',
      showInHeader: page.showInHeader !== undefined ? page.showInHeader : true,
      showInFooter: page.showInFooter !== undefined ? page.showInFooter : true,
      displayOrder: page.displayOrder || 0,
    });
    setEditingId(page.id);
    setError('');
    setSuccess(false);
    setEditorOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    setError('');
    setSuccess(false);

    try {
      if (!formData.title || !formData.slug || !formData.content) {
        throw new Error('Please fill in all required fields.');
      }

      let res;
      if (editingId) {
        res = await api.put(`/cms/pages/${editingId}`, formData);
      } else {
        res = await api.post('/cms/pages', formData);
      }

      if (res.status === 'success') {
        setSuccess(true);
        setEditorOpen(false);
        fetchPages();
      }
    } catch (err: any) {
      setError(err.message || 'Failed to save page.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to permanently delete this page? This cannot be undone.')) return;

    try {
      const res = await api.delete(`/cms/pages/${id}`);
      if (res.status === 'success') {
        setPages((prev) => prev.filter((item) => item.id !== id));
      }
    } catch (err: any) {
      alert(err.message || 'Failed to delete page.');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[50vh] flex-col space-y-2">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xxs text-slate-500 font-medium">Loading custom pages...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
        <div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Custom Pages Manager</span>
          <p className="text-slate-400 text-xxs mt-0.5">Create, edit and manage custom navigation and footer pages.</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="bg-primary text-white py-2 px-4 rounded-md text-xs font-bold flex items-center space-x-1.5 hover:bg-primary-hover shadow-sm transition-colors"
        >
          <Plus size={14} />
          <span>Create New Page</span>
        </button>
      </div>

      {/* Pages table list */}
      <div className="bg-white border border-slate-200/60 rounded-2xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-100 uppercase tracking-wider">
              <th className="p-4">Page Title</th>
              <th className="p-4">Slug Path</th>
              <th className="p-4">Header Menu</th>
              <th className="p-4">Footer Links</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
            {pages.length > 0 ? (
              pages.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/50">
                  <td className="p-4 font-bold text-slate-800 flex items-center space-x-2">
                    <BookOpen size={14} className="text-primary" />
                    <span>{p.title}</span>
                  </td>
                  <td className="p-4 text-slate-400">
                    <Link href={`/pages/${p.slug}`} target="_blank" className="hover:underline text-primary">
                      /pages/{p.slug}
                    </Link>
                  </td>
                  <td className="p-4">
                    {p.showInHeader ? (
                      <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded text-xxs font-bold">VISIBLE</span>
                    ) : (
                      <span className="bg-slate-100 text-slate-400 px-2 py-0.5 rounded text-xxs font-bold">HIDDEN</span>
                    )}
                  </td>
                  <td className="p-4">
                    {p.showInFooter ? (
                      <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded text-xxs font-bold">VISIBLE</span>
                    ) : (
                      <span className="bg-slate-100 text-slate-400 px-2 py-0.5 rounded text-xxs font-bold">HIDDEN</span>
                    )}
                  </td>
                  <td className="p-4 text-right flex justify-end space-x-2">
                    <button
                      onClick={() => handleOpenEdit(p)}
                      className="text-slate-400 hover:text-primary p-1.5 rounded-full hover:bg-slate-200/50"
                      title="Edit Details"
                    >
                      <Edit size={14} />
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="text-slate-400 hover:text-red-600 p-1.5 rounded-full hover:bg-slate-200/50"
                      title="Delete Page"
                    >
                      <Trash size={14} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="p-12 text-center text-slate-400">
                  No custom pages created yet. Click 'Create New Page' to add your first page.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Editor Modal */}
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
                {editingId ? 'Edit Page Details' : 'Create Custom Page'}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="bg-rose-50 border border-rose-200 text-rose-800 p-3 rounded-lg flex items-center space-x-2 text-xxs">
                    <AlertCircle size={14} className="text-rose-500 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">Page Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Admission Criteria"
                      value={formData.title}
                      onChange={(e) => {
                        const val = e.target.value;
                        setFormData({
                          ...formData,
                          title: val,
                          // Auto slugify if adding
                          slug: editingId ? formData.slug : val.toLowerCase().replace(/[^a-z0-9-_]/g, '-'),
                        });
                      }}
                      className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">Slug Link (URL Path) *</label>
                    <div className="flex items-center space-x-1 bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-xs">
                      <span className="text-slate-400">/pages/</span>
                      <input
                        type="text"
                        required
                        placeholder="admission-criteria"
                        value={formData.slug}
                        onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-_]/g, '-') })}
                        className="bg-transparent focus:outline-none text-slate-800 flex-grow"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Page Content (Supports HTML formatting) *</label>
                  <textarea
                    rows={12}
                    required
                    placeholder="Enter page body text. You can use standard HTML elements like <p>, <h2>, <strong>, <ul>, <li> to format your page nicely."
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800 font-mono leading-relaxed"
                  ></textarea>
                </div>

                <div className="grid grid-cols-3 gap-4 items-center">
                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, showInHeader: !formData.showInHeader })}
                      className="text-primary"
                    >
                      {formData.showInHeader ? <ToggleRight size={32} /> : <ToggleLeft size={32} className="text-slate-300" />}
                    </button>
                    <span className="text-xs font-bold text-slate-700">Show in Header Menu</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, showInFooter: !formData.showInFooter })}
                      className="text-primary"
                    >
                      {formData.showInFooter ? <ToggleRight size={32} /> : <ToggleLeft size={32} className="text-slate-300" />}
                    </button>
                    <span className="text-xs font-bold text-slate-700">Show in Footer Links</span>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">Display Order</label>
                    <input
                      type="number"
                      value={formData.displayOrder}
                      onChange={(e) => setFormData({ ...formData, displayOrder: parseInt(e.target.value, 10) || 0 })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                    />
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
                    {formLoading ? 'Saving...' : editingId ? 'Save Changes' : 'Publish Page'}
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
