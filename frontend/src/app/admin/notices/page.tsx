'use client';

import React, { useState, useEffect } from 'react';
import { api } from '@/services/api';
import { Trash, CheckCircle, AlertCircle, Plus, FileText, Bell } from 'lucide-react';

export default function AdminNoticesPage() {
  const [notices, setNotices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editorOpen, setEditorOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'NOTICE',
    fileUrl: '',
  });

  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const fetchNotices = async () => {
    setLoading(true);
    try {
      const response = await api.get('/cms/notices?limit=100');
      if (response.status === 'success') {
        setNotices(response.data);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch notices.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const handleOpenAdd = () => {
    setFormData({
      title: '',
      content: '',
      category: 'NOTICE',
      fileUrl: '',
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
      setFormData((prev) => ({ ...prev, fileUrl: data.data.url }));
    } catch (err: any) {
      setError(err.message || 'File upload failed.');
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
      if (!formData.title || !formData.category) {
        throw new Error('Please fill in required fields.');
      }

      const res = await api.post('/cms/notices', formData);

      if (res.status === 'success') {
        setSuccess(true);
        setEditorOpen(false);
        fetchNotices();
      }
    } catch (err: any) {
      setError(err.message || 'Failed to save notice.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this notice?')) return;

    try {
      const res = await api.delete(`/cms/notices/${id}`);
      if (res.status === 'success') {
        setNotices((prev) => prev.filter((item) => item.id !== id));
      }
    } catch (err: any) {
      alert(err.message || 'Failed to delete notice.');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[50vh] flex-col space-y-2">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xxs text-slate-500 font-medium">Loading circulars board...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Notice Board</span>
        <button
          onClick={handleOpenAdd}
          className="bg-primary text-white py-2 px-4 rounded-md text-xs font-bold flex items-center space-x-1.5 hover:bg-primary-hover shadow-sm transition-colors"
        >
          <Plus size={14} />
          <span>Publish Notice/Circular</span>
        </button>
      </div>

      {/* Notices Table */}
      <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase">
                <th className="p-4">Title</th>
                <th className="p-4">Type</th>
                <th className="p-4">Published Date</th>
                <th className="p-4">Attachment</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {notices.map((notice) => (
                <tr key={notice.id} className="hover:bg-slate-50/50">
                  <td className="p-4">
                    <div className="font-bold text-slate-800 flex items-center space-x-2">
                      <Bell size={12} className="text-slate-400" />
                      <span>{notice.title}</span>
                    </div>
                    {notice.content && (
                      <div className="text-slate-400 text-xxs truncate max-w-sm mt-1">{notice.content}</div>
                    )}
                  </td>
                  <td className="p-4">
                    <span className="bg-slate-100 text-slate-600 text-xxs font-bold px-2 py-0.5 rounded-full uppercase">
                      {notice.category}
                    </span>
                  </td>
                  <td className="p-4 text-slate-400">
                    {new Date(notice.publishedAt || notice.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-4">
                    {notice.fileUrl ? (
                      <a
                        href={`http://localhost:5000${notice.fileUrl}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary font-bold hover:underline flex items-center space-x-1"
                      >
                        <FileText size={12} />
                        <span>Attachment</span>
                      </a>
                    ) : (
                      <span className="text-slate-400 italic">None</span>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-center">
                      <button
                        onClick={() => handleDelete(notice.id)}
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
              Publish Notice / Circular
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-rose-50 border border-rose-200 text-rose-800 p-3 rounded-lg flex items-center space-x-2 text-xxs">
                  <AlertCircle size={14} className="text-rose-500 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Notice Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Summer Vacation Declaration 2026"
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
                    <option value="NOTICE">NOTICE</option>
                    <option value="CIRCULAR">CIRCULAR</option>
                    <option value="CALENDAR">CALENDAR</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">PDF Attachment (Optional)</label>
                  <div className="flex items-center space-x-3 mt-1.5">
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="notice-file-upload"
                    />
                    <label
                      htmlFor="notice-file-upload"
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-2 px-4 rounded-md cursor-pointer border border-slate-300"
                    >
                      Choose PDF File
                    </label>
                    {formData.fileUrl && (
                      <span className="text-slate-400 text-xxs font-semibold truncate max-w-[150px]">
                        {formData.fileUrl.split('/').pop()}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Detailed description / Content text</label>
                <textarea
                  rows={6}
                  placeholder="Provide notice announcement message details..."
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800 leading-relaxed font-sans"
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
                  {formLoading ? 'Publishing...' : 'Publish Announcement'}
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
