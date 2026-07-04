'use client';

import React, { useState } from 'react';
import { api } from '@/services/api';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [dbPage, setDbPage] = useState<any>(null);

  React.useEffect(() => {
    const fetchPage = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/cms/pages/s/contact');
        const data = await res.json();
        if (data.status === 'success') {
          setDbPage(data.data);
        }
      } catch (e) {}
    };
    fetchPage();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      if (!formData.name || !formData.phone || !formData.message || !formData.subject) {
        throw new Error('Please fill in all required fields.');
      }

      await api.post('/cms/enquiries/submit', {
        type: 'CONTACT',
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
      });

      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    } catch (err: any) {
      setError(err.message || 'Submission failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 md:px-8 space-y-16">
      {/* Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-accent text-xs font-bold uppercase tracking-wider">Contact School Office</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-primary tracking-tight">
          {dbPage?.title || 'Get in Touch'}
        </h1>
        {dbPage?.content ? (
          <div 
            className="text-slate-500 text-sm leading-relaxed space-y-4 text-left border border-slate-200/50 bg-slate-50/50 p-6 rounded-2xl"
            dangerouslySetInnerHTML={{ __html: dbPage.content }}
          />
        ) : (
          <p className="text-slate-500 text-sm">
            Have general queries, admission questions, or feedback? Reach out directly via our school phone, visit the campus in Baran, or submit the form below.
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Side: Cards */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start space-x-4">
            <div className="w-10 h-10 rounded-xl bg-slate-50 text-primary flex items-center justify-center shrink-0">
              <MapPin size={22} className="text-primary" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm">Campus Address</h4>
              <p className="text-slate-500 text-xs mt-1 leading-relaxed">
                New ERA Convent School, Baran, Rajasthan - 325205
              </p>
              <a
                href="https://maps.google.com/?q=New+ERA+Convent+School+Baran+Rajasthan"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline text-xxs font-bold inline-flex items-center space-x-1 mt-3"
              >
                <span>Open Google Maps</span>
                <ExternalLink size={10} />
              </a>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start space-x-4">
            <div className="w-10 h-10 rounded-xl bg-slate-50 text-primary flex items-center justify-center shrink-0">
              <Phone size={22} className="text-primary" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm">Call/WhatsApp Phone</h4>
              <p className="text-slate-500 text-xs mt-1">
                +91-9460060000
              </p>
              <a
                href="https://wa.me/919460060000"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-600 hover:underline text-xxs font-bold inline-flex items-center space-x-1 mt-3"
              >
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start space-x-4">
            <div className="w-10 h-10 rounded-xl bg-slate-50 text-primary flex items-center justify-center shrink-0">
              <Mail size={22} className="text-primary" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm">Email Address</h4>
              <p className="text-slate-500 text-xs mt-1">
                info@neweraconvent.com
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start space-x-4">
            <div className="w-10 h-10 rounded-xl bg-slate-50 text-primary flex items-center justify-center shrink-0">
              <Clock size={22} className="text-primary" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm">Office Working Timings</h4>
              <p className="text-slate-500 text-xs mt-1">
                Mon - Sat: 8:00 AM - 2:00 PM
              </p>
              <p className="text-slate-400 text-xxs mt-0.5">Closed on public holidays and Sundays.</p>
            </div>
          </div>
        </div>

        {/* Right Side: General Form */}
        <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-slate-100 shadow-md">
          <h3 className="text-xl font-bold text-primary mb-6">Send Message To Office</h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            {success && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl flex items-start space-x-3 text-xs">
                <CheckCircle size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Form Submitted successfully</p>
                  <p className="mt-1 font-medium">Thank you. Your message has been saved in the school archives. We will review and reply soon.</p>
                </div>
              </div>
            )}

            {error && (
              <div className="bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-xl flex items-start space-x-3 text-xs">
                <AlertCircle size={16} className="text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Error Submitting Message</p>
                  <p className="mt-1">{error}</p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label htmlFor="name" className="text-xs font-bold text-slate-700 block">
                  Your Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="e.g. Anil Nagar"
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
            </div>

            <div className="space-y-1">
              <label htmlFor="email" className="text-xs font-bold text-slate-700 block">
                Email Address (Optional)
              </label>
              <input
                id="email"
                type="email"
                placeholder="e.g. email@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-sm focus:outline-none focus:border-primary text-slate-800"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="subject" className="text-xs font-bold text-slate-700 block">
                Subject <span className="text-rose-500">*</span>
              </label>
              <input
                id="subject"
                type="text"
                required
                placeholder="e.g. Request for Transfer Certificate / General query"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-3 text-sm focus:outline-none focus:border-primary text-slate-800"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="message" className="text-xs font-bold text-slate-700 block">
                Your detailed message <span className="text-rose-500">*</span>
              </label>
              <textarea
                id="message"
                required
                rows={5}
                placeholder="Provide detailed information regarding your request..."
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
              {loading ? 'Sending Message...' : 'Submit Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
