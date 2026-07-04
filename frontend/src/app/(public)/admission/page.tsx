'use client';

import React, { useState } from 'react';
import { api } from '@/services/api';
import {
  GraduationCap,
  Calendar,
  FileText,
  HelpCircle,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';

export default function AdmissionPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    grade: 'Playgroup',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [dbPage, setDbPage] = useState<any>(null);

  React.useEffect(() => {
    const fetchPage = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/cms/pages/s/admission');
        const data = await res.json();
        if (data.status === 'success') {
          setDbPage(data.data);
        }
      } catch (e) {}
    };
    fetchPage();
  }, []);

  const grades = [
    'Playgroup',
    'Nursery / LKG',
    'Prep / UKG',
    'Grade I',
    'Grade II',
    'Grade III',
    'Grade IV',
    'Grade V',
    'Grade VI',
    'Grade VII',
    'Grade VIII',
    'Grade IX',
    'Grade X',
    'Grade XI (Science)',
    'Grade XI (Commerce)',
    'Grade XII (Science)',
    'Grade XII (Commerce)',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      if (!formData.name || !formData.phone || !formData.message) {
        throw new Error('Please fill in all required fields.');
      }

      await api.post('/cms/enquiries/submit', {
        type: 'ADMISSION',
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: `Admission Enquiry for ${formData.grade}`,
        message: `Grade requested: ${formData.grade}. Additional message: ${formData.message}`,
      });

      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        grade: 'Playgroup',
        message: '',
      });
    } catch (err: any) {
      setError(err.message || 'Failed to submit enquiry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 md:px-8 space-y-16">
      {/* Banner / Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="bg-accent/15 text-accent text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
          Admissions 2026-27
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-primary tracking-tight">
          {dbPage?.title || 'Join the New ERA Family'}
        </h1>
        {dbPage?.content ? (
          <div 
            className="text-slate-500 text-sm leading-relaxed space-y-4 text-left border border-slate-200/50 bg-slate-50/50 p-6 rounded-2xl"
            dangerouslySetInnerHTML={{ __html: dbPage.content }}
          />
        ) : (
          <p className="text-slate-500 text-base">
            Invest in your child's learning today. Follow our simple admission steps or fill out the enquiry form below, and our administrative office will get in touch.
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Side: Steps & Documents */}
        <div className="lg:col-span-7 space-y-10">
          {/* Steps */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-primary border-b border-slate-100 pb-3 flex items-center space-x-2">
              <GraduationCap className="text-accent" size={24} />
              <span>Admission Process Steps</span>
            </h2>
            <div className="space-y-6 relative border-l border-slate-200 pl-6 ml-3">
              <div className="relative">
                <div className="absolute -left-9 top-0 w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                  1
                </div>
                <h4 className="font-bold text-slate-800 text-sm">Download Prospectus & Form</h4>
                <p className="text-xs text-slate-500 mt-1">
                  Obtain the admission forms either from our downloads page online or collect a prospectus packet directly from the school registration desk.
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-9 top-0 w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                  2
                </div>
                <h4 className="font-bold text-slate-800 text-sm">Form Submission</h4>
                <p className="text-xs text-slate-500 mt-1">
                  Fill in candidate details, attach required legal documents (Birth Certificate, TC, Report Card), and submit them to the admin office.
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-9 top-0 w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                  3
                </div>
                <h4 className="font-bold text-slate-800 text-sm">Interaction & Assessment</h4>
                <p className="text-xs text-slate-500 mt-1">
                  A pleasant informal interaction is arranged for pre-primary applicants. A basic aptitude assessment is conducted for grade II upwards.
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-9 top-0 w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                  4
                </div>
                <h4 className="font-bold text-slate-800 text-sm">Verification & Fee Payment</h4>
                <p className="text-xs text-slate-500 mt-1">
                  Upon approval of credentials, clear the admission fee installments to secure enrollment and obtain uniforms/books lists.
                </p>
              </div>
            </div>
          </div>

          {/* Required Documents */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-primary border-b border-slate-100 pb-3 flex items-center space-x-2">
              <FileText className="text-accent" size={24} />
              <span>Required Documents Checklist</span>
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
              <li className="flex items-center space-x-2">
                <CheckCircle size={14} className="text-emerald-500 shrink-0" />
                <span>Original Birth Certificate (for Nursery-Grade I)</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle size={14} className="text-emerald-500 shrink-0" />
                <span>Original Transfer Certificate (TC) from previous school</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle size={14} className="text-emerald-500 shrink-0" />
                <span>Photocopy of student Aadhaar Card</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle size={14} className="text-emerald-500 shrink-0" />
                <span>Previous Grade Marksheet / Report Card</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle size={14} className="text-emerald-500 shrink-0" />
                <span>4 passport size color photographs of the student</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle size={14} className="text-emerald-500 shrink-0" />
                <span>Photocopy of Parent Aadhaar Cards</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Side: Admission Enquiry Form */}
        <div className="lg:col-span-5 bg-white p-8 rounded-2xl border border-slate-100 shadow-md">
          <div className="space-y-2 mb-6">
            <h3 className="text-xl font-bold text-primary">Admission Enquiry Form</h3>
            <p className="text-xs text-slate-500">Provide details below, and our team will get in touch with you within 24 hours.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {success && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl flex items-start space-x-3 text-xs">
                <CheckCircle size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Submission Successful!</p>
                  <p className="mt-1">We have saved your admission enquiry. The school registration desk will call you shortly.</p>
                </div>
              </div>
            )}

            {error && (
              <div className="bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-xl flex items-start space-x-3 text-xs animate-fade-in-up">
                <AlertCircle size={16} className="text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Error Submitting Form</p>
                  <p className="mt-1">{error}</p>
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label htmlFor="name" className="text-xs font-bold text-slate-700 block">
                Parent / Guardian Name <span className="text-rose-500">*</span>
              </label>
              <input
                id="name"
                type="text"
                required
                placeholder="e.g. Ramesh Nagar"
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
                Email Address (Optional)
              </label>
              <input
                id="email"
                type="email"
                placeholder="e.g. parent@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-sm focus:outline-none focus:border-primary text-slate-800"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="grade" className="text-xs font-bold text-slate-700 block">
                Grade Requesting Admission <span className="text-rose-500">*</span>
              </label>
              <select
                id="grade"
                value={formData.grade}
                onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-md py-2.5 px-3 text-sm focus:outline-none focus:border-primary text-slate-800"
              >
                {grades.map((gr) => (
                  <option key={gr} value={gr}>
                    {gr}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="message" className="text-xs font-bold text-slate-700 block">
                Brief message or questions <span className="text-rose-500">*</span>
              </label>
              <textarea
                id="message"
                required
                rows={4}
                placeholder="Details of candidate, past school percentage, etc..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-sm focus:outline-none focus:border-primary text-slate-800"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-3 rounded-md font-bold shadow-md hover:bg-primary-hover transition-colors text-sm disabled:bg-slate-300"
            >
              {loading ? 'Submitting Enquiry...' : 'Submit Admission Enquiry'}
            </button>
          </form>
        </div>
      </div>

      {/* FAQs Section */}
      <div className="space-y-6 border-t border-slate-100 pt-16">
        <h2 className="text-2xl font-bold text-primary text-center">Frequently Asked Questions</h2>
        <div className="w-12 h-1 bg-accent mx-auto mb-10"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
          <div className="space-y-2">
            <h4 className="font-bold text-slate-800 flex items-center space-x-1">
              <HelpCircle size={16} className="text-accent shrink-0" />
              <span>What is the minimum age for nursery admissions?</span>
            </h4>
            <p className="text-slate-500 pl-5">
              The candidate must be 3 years of age as of March 31st of the academic year in which admission is sought.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-slate-800 flex items-center space-x-1">
              <HelpCircle size={16} className="text-accent shrink-0" />
              <span>Does the school provide bus transport facility?</span>
            </h4>
            <p className="text-slate-500 pl-5">
              Yes, we run dedicated bus routes covering all major residential wards of Baran town. Complete GPS and CCTV are present in school vehicles.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-slate-800 flex items-center space-x-1">
              <HelpCircle size={16} className="text-accent shrink-0" />
              <span>Is there a school board test required for Grade IX?</span>
            </h4>
            <p className="text-slate-500 pl-5">
              Yes, a basic academic suitability evaluation covering English, Mathematics, and General Science is conducted to assess candidates.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-slate-800 flex items-center space-x-1">
              <HelpCircle size={16} className="text-accent shrink-0" />
              <span>What is the fee payment schedule?</span>
            </h4>
            <p className="text-slate-500 pl-5">
              School fees can be cleared in four quarterly installments. Exact booklets and banks links are downloadable from our portal.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
