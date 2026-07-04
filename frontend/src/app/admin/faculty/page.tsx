'use client';

import React, { useState, useEffect } from 'react';
import { api, getMediaUrl } from '@/services/api';
import { Trash, Edit, CheckCircle, AlertCircle, Plus, GraduationCap } from 'lucide-react';

export default function AdminFacultyPage() {
  const [faculty, setFaculty] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    designation: '',
    department: 'General',
    qualification: '',
    experience: '',
    email: '',
    photoUrl: '',
    displayOrder: 0,
  });

  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const fetchFaculty = async () => {
    setLoading(true);
    try {
      const response = await api.get('/cms/faculty');
      if (response.status === 'success') {
        setFaculty(response.data);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch faculty list.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaculty();
  }, []);

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData({
      name: '',
      designation: '',
      department: 'General',
      qualification: '',
      experience: '',
      email: '',
      photoUrl: '',
      displayOrder: faculty.length + 1,
    });
    setError('');
    setSuccess(false);
    setEditorOpen(true);
  };

  const handleOpenEdit = (member: any) => {
    setFormData({
      name: member.name || '',
      designation: member.designation || '',
      department: member.department || 'General',
      qualification: member.qualification || '',
      experience: member.experience || '',
      email: member.email || '',
      photoUrl: member.photoUrl || '',
      displayOrder: member.displayOrder || 0,
    });
    setEditingId(member.id);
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
      setFormData((prev) => ({ ...prev, photoUrl: data.data.url }));
    } catch (err: any) {
      setError(err.message || 'Photo upload failed.');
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
      if (!formData.name || !formData.designation || !formData.qualification || !formData.experience) {
        throw new Error('Please fill in required fields.');
      }

      let res;
      if (editingId) {
        res = await api.put(`/cms/faculty/${editingId}`, formData);
      } else {
        res = await api.post('/cms/faculty', formData);
      }

      if (res.status === 'success') {
        setSuccess(true);
        setEditorOpen(false);
        fetchFaculty();
      }
    } catch (err: any) {
      setError(err.message || 'Failed to save faculty member.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to remove this teacher from the list?')) return;

    try {
      const res = await api.delete(`/cms/faculty/${id}`);
      if (res.status === 'success') {
        setFaculty((prev) => prev.filter((item) => item.id !== id));
      }
    } catch (err: any) {
      alert(err.message || 'Failed to delete faculty member.');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[50vh] flex-col space-y-2">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xxs text-slate-500 font-medium">Loading faculty list...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
        <div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Faculty Directory Manager</span>
          <p className="text-slate-400 text-xxs mt-0.5">Add, edit, or delete listings of teaching staff and school mentors.</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="bg-primary text-white py-2 px-4 rounded-md text-xs font-bold flex items-center space-x-1.5 hover:bg-primary-hover shadow-sm transition-colors"
        >
          <Plus size={14} />
          <span>Add Faculty Member</span>
        </button>
      </div>

      {/* Grid of Faculty */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {faculty.map((member) => (
          <div key={member.id} className="group bg-white rounded-xl overflow-hidden border border-slate-200/60 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="p-5 flex items-start space-x-4">
              {member.photoUrl ? (
                <img
                  src={getMediaUrl(member.photoUrl)}
                  alt={member.name}
                  className="w-16 h-16 object-cover rounded-lg border border-slate-200 bg-slate-100"
                />
              ) : (
                <div className="w-16 h-16 rounded-lg bg-primary/5 text-primary flex items-center justify-center font-bold">
                  <GraduationCap size={28} />
                </div>
              )}
              <div className="space-y-1">
                <span className="bg-slate-100 text-slate-600 text-xxs font-bold px-2 py-0.5 rounded-full uppercase">
                  {member.department}
                </span>
                <h4 className="font-extrabold text-slate-800 text-sm leading-tight mt-1">{member.name}</h4>
                <p className="text-primary text-xxs font-semibold">{member.designation}</p>
                <div className="text-slate-400 text-xxs space-y-0.5 pt-1">
                  <div>Q: {member.qualification}</div>
                  <div>Exp: {member.experience}</div>
                </div>
              </div>
            </div>
            <div className="p-3 bg-slate-50/50 border-t border-slate-100 flex justify-end space-x-2">
              <button
                onClick={() => handleOpenEdit(member)}
                className="text-slate-400 hover:text-primary p-1.5 rounded-full hover:bg-slate-200/50"
                title="Edit Details"
              >
                <Edit size={14} />
              </button>
              <button
                onClick={() => handleDelete(member.id)}
                className="text-slate-400 hover:text-red-600 p-1.5 rounded-full hover:bg-slate-200/50"
                title="Remove Member"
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
                {editingId ? 'Edit Faculty Member' : 'Add Faculty Member'}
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
                    <label className="text-xs font-bold text-slate-700 block">Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Mr. Sunil Mehta"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">Designation *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Senior PGT Mathematics"
                      value={formData.designation}
                      onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">Department *</label>
                    <select
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                    >
                      <option value="Mathematics">Mathematics</option>
                      <option value="Science">Science</option>
                      <option value="English">English</option>
                      <option value="Hindi">Hindi</option>
                      <option value="Social Studies">Social Studies</option>
                      <option value="Computers">Computers</option>
                      <option value="Sports">Sports</option>
                      <option value="General">General</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">School Email (Optional)</label>
                    <input
                      type="email"
                      placeholder="e.g. sunil.maths@neweraconvent.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">Qualifications *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. M.Sc. Mathematics, B.Ed."
                      value={formData.qualification}
                      onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">Experience *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 12 Years"
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-xs focus:outline-none focus:border-primary text-slate-800"
                    />
                  </div>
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
                    <label className="text-xs font-bold text-slate-700 block">Profile Photo *</label>
                    <div className="flex items-center space-x-3 mt-1.5">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        id="faculty-photo-file"
                      />
                      <label
                        htmlFor="faculty-photo-file"
                        className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-2 px-4 rounded-md cursor-pointer border border-slate-300"
                      >
                        Choose Image File
                      </label>
                      {formData.photoUrl && (
                        <span className="text-slate-400 text-xxs font-semibold truncate max-w-[150px]">
                          {formData.photoUrl.split('/').pop()}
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
                    {formLoading ? 'Saving...' : editingId ? 'Save Changes' : 'Add Faculty'}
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
