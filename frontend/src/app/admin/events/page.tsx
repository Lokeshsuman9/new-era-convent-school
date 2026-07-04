'use client';

import React, { useState, useEffect } from 'react';
import { api, getMediaUrl } from '@/services/api';
import { Trash, Edit, CheckCircle, AlertCircle, Plus } from 'lucide-react';

export default function AdminEventsPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editorOpen, setEditorOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    venue: '',
    date: '',
    time: '',
    imageUrl: '',
    registrationUrl: '',
    status: 'UPCOMING',
  });

  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const response = await api.get('/cms/events?limit=100');
      if (response.status === 'success') {
        setEvents(response.data);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch events.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleOpenAdd = () => {
    setSelectedEvent(null);
    setFormData({
      title: '',
      description: '',
      venue: '',
      date: '',
      time: '',
      imageUrl: '',
      registrationUrl: '',
      status: 'UPCOMING',
    });
    setError('');
    setSuccess(false);
    setEditorOpen(true);
  };

  const handleOpenEdit = (evt: any) => {
    setSelectedEvent(evt);
    setFormData({
      title: evt.title,
      description: evt.description,
      venue: evt.venue,
      date: evt.date ? new Date(evt.date).toISOString().split('T')[0] : '',
      time: evt.time,
      imageUrl: evt.imageUrl || '',
      registrationUrl: evt.registrationUrl || '',
      status: evt.status,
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
      if (!formData.title || !formData.description || !formData.venue || !formData.date || !formData.time) {
        throw new Error('Please fill in all required fields.');
      }

      let res;
      if (selectedEvent) {
        res = await api.put(`/cms/events/${selectedEvent.id}`, formData);
      } else {
        res = await api.post('/cms/events', formData);
      }

      if (res.status === 'success') {
        setSuccess(true);
        setEditorOpen(false);
        fetchEvents();
      }
    } catch (err: any) {
      setError(err.message || 'Failed to save event.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this event? This action is permanent.')) return;

    try {
      const res = await api.delete(`/cms/events/${id}`);
      if (res.status === 'success') {
        setEvents((prev) => prev.filter((item) => item.id !== id));
      }
    } catch (err: any) {
      alert(err.message || 'Failed to delete event.');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[50vh] flex-col space-y-2">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xxs text-slate-500 font-medium">Loading events list...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Events Ledger</span>
        <button
          onClick={handleOpenAdd}
          className="bg-primary text-white py-2 px-4 rounded-md text-xs font-bold flex items-center space-x-1.5 hover:bg-primary-hover shadow-sm transition-colors"
        >
          <Plus size={14} />
          <span>Add School Event</span>
        </button>
      </div>

      {/* Events Table */}
      <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase">
                <th className="p-4">Event Details</th>
                <th className="p-4">Venue</th>
                <th className="p-4">Date/Time</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {events.map((evt) => (
                <tr key={evt.id} className="hover:bg-slate-50/50">
                  <td className="p-4 flex items-center space-x-3">
                    {evt.imageUrl ? (
                      <img
                        src={getMediaUrl(evt.imageUrl)}
                        alt={evt.title}
                        className="w-12 h-12 object-cover rounded-md bg-slate-100 border border-slate-200"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-md bg-primary/5 text-primary flex items-center justify-center font-bold">
                        EVT
                      </div>
                    )}
                    <div>
                      <div className="font-bold text-slate-800">{evt.title}</div>
                      <div className="text-slate-400 text-xxs line-clamp-1">{evt.description}</div>
                    </div>
                  </td>
                  <td className="p-4 font-semibold text-slate-700">{evt.venue}</td>
                  <td className="p-4 text-slate-400">
                    <div>{new Date(evt.date).toLocaleDateString()}</div>
                    <div className="text-xxs">{evt.time}</div>
                  </td>
                  <td className="p-4">
                    <span
                      className={`text-xxs font-bold px-2.5 py-0.5 rounded-full ${
                        evt.status === 'UPCOMING'
                          ? 'bg-blue-100 text-blue-800'
                          : evt.status === 'PAST'
                          ? 'bg-slate-100 text-slate-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {evt.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-center space-x-2">
                      <button
                        onClick={() => handleOpenEdit(evt)}
                        className="text-slate-500 hover:text-primary p-1.5 rounded-full hover:bg-slate-100"
                        title="Edit"
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(evt.id)}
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
            <div className="bg-white rounded-2xl w-full max-w-3xl shadow-2xl p-6 relative">
            <button
              onClick={() => setEditorOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 text-xl font-bold"
            >
              ×
            </button>
            <h3 className="font-extrabold text-slate-800 text-lg border-b border-slate-100 pb-3 mb-6">
              {selectedEvent ? 'Edit School Event' : 'Create School Event'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-rose-50 border border-rose-200 text-rose-800 p-3 rounded-lg flex items-center space-x-2 text-xxs">
                  <AlertCircle size={14} className="text-rose-500 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Event Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Science Exhibition & Science Fair"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Description *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Brief details regarding event schedules, guest speakers..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Date *</label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Time *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 9:00 AM - 1:00 PM"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Venue *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. School Assembly Hall"
                    value={formData.venue}
                    onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                  >
                    <option value="UPCOMING">UPCOMING</option>
                    <option value="PAST">PAST</option>
                    <option value="CANCELLED">CANCELLED</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Registration link (Optional)</label>
                  <input
                    type="url"
                    placeholder="e.g. https://forms.google.com/..."
                    value={formData.registrationUrl}
                    onChange={(e) => setFormData({ ...formData, registrationUrl: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Banner Image</label>
                  <div className="flex items-center space-x-3 mt-1.5">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="event-image-file"
                    />
                    <label
                      htmlFor="event-image-file"
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-2 px-4 rounded-md cursor-pointer border border-slate-300"
                    >
                      Choose Image File
                    </label>
                    {formData.imageUrl && (
                      <span className="text-slate-400 text-xxs font-semibold truncate max-w-[200px]">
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
                  {formLoading ? 'Saving...' : 'Save Event'}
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
