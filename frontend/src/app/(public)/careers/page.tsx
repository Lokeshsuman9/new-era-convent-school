'use client';

import React, { useState, useEffect } from 'react';
import { api } from '@/services/api';
import {
  Briefcase,
  Calendar,
  User,
  Mail,
  Phone,
  FileText,
  CheckCircle,
  AlertCircle,
  Clock,
} from 'lucide-react';

const MOCK_JOBS = [
  {
    id: '1',
    title: 'Senior PGT Chemistry Teacher',
    department: 'Science',
    description: 'Teach Chemistry to Grade XI & XII board classes. Lead practical laboratory courses and prepare question papers.',
    eligibility: 'M.Sc. Chemistry with B.Ed. minimum 3 years board teaching experience.',
    deadline: '2026-08-30',
  },
  {
    id: '2',
    title: 'Computer Science Instructor (TGT)',
    department: 'IT / Computers',
    description: 'Teach computer operations, scratch coding, and basic html to middle school grades.',
    eligibility: 'BCA / B.Sc. IT / B.Tech. Computer Science.',
    deadline: '2026-08-15',
  }
];

export default function CareersPage() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [selectedJob, setSelectedJob] = useState<any>(null);
  const [dbPage, setDbPage] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    coverLetter: '',
    resumeUrl: '', // Using text for simplicity, or we will wire file upload
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const fetchPageAndJobs = async () => {
      try {
        const pageRes = await fetch('http://localhost:5000/api/cms/pages/s/careers');
        const pageData = await pageRes.json();
        if (pageData.status === 'success') {
          setDbPage(pageData.data);
        }
      } catch (e) {}

      try {
        const response = await fetch('http://localhost:5000/api/cms/careers');
        const data = await response.json();
        if (data.status === 'success' && data.data.length > 0) {
          setJobs(data.data);
        } else {
          setJobs(MOCK_JOBS);
        }
      } catch (err) {
        setJobs(MOCK_JOBS);
      }
    };
    fetchPageAndJobs();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError('');
    try {
      const data = await api.upload(file);
      setFormData((prev) => ({ ...prev, resumeUrl: data.data.url }));
    } catch (err: any) {
      setError(err.message || 'File upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      if (!selectedJob) {
        throw new Error('Please select a vacancy position.');
      }
      if (!formData.name || !formData.email || !formData.phone || !formData.resumeUrl) {
        throw new Error('Please fill in all required fields and upload your resume.');
      }

      await api.post('/cms/careers/apply', {
        careerId: selectedJob.id,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        coverLetter: formData.coverLetter,
        resumeUrl: formData.resumeUrl,
      });

      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        coverLetter: '',
        resumeUrl: '',
      });
      setSelectedJob(null);
    } catch (err: any) {
      setError(err.message || 'Application submission failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 md:px-8 space-y-16">
      {/* Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-accent text-xs font-bold uppercase tracking-wider">Careers Desk</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-primary tracking-tight">
          {dbPage?.title || 'Work With Us'}
        </h1>
        {dbPage?.content ? (
          <div 
            className="text-slate-500 text-sm leading-relaxed space-y-4 text-left border border-slate-200/50 bg-slate-50/50 p-6 rounded-2xl"
            dangerouslySetInnerHTML={{ __html: dbPage.content }}
          />
        ) : (
          <p className="text-slate-500 text-sm">
            Shape minds and advance your educational career. Apply to our open job vacancies by filling out the application portal below.
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Side: Vacancies list */}
        <div className="lg:col-span-7 space-y-6">
          <h2 className="text-xl font-bold text-primary border-b border-slate-100 pb-3 flex items-center space-x-2">
            <Briefcase className="text-accent" size={22} />
            <span>Open Vacancies ({jobs.length})</span>
          </h2>

          {jobs.map((job) => (
            <div
              key={job.id}
              className={`p-6 rounded-2xl border transition-all duration-200 cursor-pointer ${
                selectedJob?.id === job.id
                  ? 'border-primary bg-primary/5 shadow-md'
                  : 'border-slate-100 bg-white hover:border-slate-300'
              }`}
              onClick={() => {
                setSelectedJob(job);
                setSuccess(false);
              }}
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className="bg-primary/5 text-primary text-xxs font-bold uppercase px-2.5 py-1 rounded-md">
                    {job.department}
                  </span>
                  <h4 className="font-bold text-slate-800 text-sm mt-2">{job.title}</h4>
                </div>
                <span className="text-slate-400 text-xxs font-bold flex items-center space-x-1">
                  <Clock size={10} className="mr-0.5" />
                  <span>Apply before: {new Date(job.deadline).toLocaleDateString()}</span>
                </span>
              </div>
              <p className="text-slate-500 text-xs mt-3">{job.description}</p>
              <div className="border-t border-slate-200/60 pt-3 mt-4 text-xxs text-slate-600">
                <strong>Eligibility:</strong> {job.eligibility}
              </div>
            </div>
          ))}
        </div>

        {/* Right Side: Apply Form */}
        <div className="lg:col-span-5 bg-white p-8 rounded-2xl border border-slate-100 shadow-md">
          <h3 className="text-xl font-bold text-primary mb-6">Job Application Portal</h3>

          {selectedJob ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              {success && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl flex items-start space-x-3 text-xs">
                  <CheckCircle size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Application Received!</p>
                    <p className="mt-1">We have logged your application. The management team will review your resume and contact you if shortlisted.</p>
                  </div>
                </div>
              )}

              {error && (
                <div className="bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-xl flex items-start space-x-3 text-xs">
                  <AlertCircle size={16} className="text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Error Submitting Resume</p>
                    <p className="mt-1">{error}</p>
                  </div>
                </div>
              )}

              <div className="bg-primary/5 p-4 rounded-xl border border-primary/10">
                <span className="text-slate-400 text-xxs font-bold uppercase block">Applying for:</span>
                <span className="font-bold text-slate-800 text-sm block mt-1">{selectedJob.title}</span>
              </div>

              <div className="space-y-1">
                <label htmlFor="name" className="text-xs font-bold text-slate-700 block">
                  Your Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="e.g. Sunita Nagar"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-sm focus:outline-none focus:border-primary text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="phone" className="text-xs font-bold text-slate-700 block">
                  Contact Phone Number <span className="text-rose-500">*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  placeholder="e.g. +91 9460000000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-sm focus:outline-none focus:border-primary text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="email" className="text-xs font-bold text-slate-700 block">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="e.g. teacher@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-sm focus:outline-none focus:border-primary text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">
                  Upload Resume (PDF / Word) <span className="text-rose-500">*</span>
                </label>
                <div className="flex items-center space-x-3 mt-1.5">
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="resume-file"
                  />
                  <label
                    htmlFor="resume-file"
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-2 px-4 rounded-md cursor-pointer border border-slate-300"
                  >
                    {uploading ? 'Uploading File...' : 'Choose Document'}
                  </label>
                  {formData.resumeUrl && (
                    <span className="text-emerald-600 text-xxs font-bold flex items-center space-x-1">
                      <CheckCircle size={12} className="mr-0.5" />
                      <span>Uploaded!</span>
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="cover" className="text-xs font-bold text-slate-700 block">
                  Short Cover Letter (Optional)
                </label>
                <textarea
                  id="cover"
                  rows={4}
                  placeholder="Briefly state your qualifications and career objectives..."
                  value={formData.coverLetter}
                  onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-sm focus:outline-none focus:border-primary text-slate-800"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading || uploading}
                className="w-full bg-primary text-white py-3 rounded-md font-bold shadow-md hover:bg-primary-hover transition-colors text-sm disabled:bg-slate-300"
              >
                {loading ? 'Submitting Application...' : 'Submit Job Application'}
              </button>
            </form>
          ) : (
            <div className="text-center py-12 text-slate-500 text-xs">
              <p>Please select an open vacancy position from the left listings list to start your application.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
