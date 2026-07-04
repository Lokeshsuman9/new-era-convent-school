'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { GraduationCap, Lock, Mail, AlertCircle, CheckCircle } from 'lucide-react';
import { api } from '@/services/api';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // If already logged in, redirect to admin
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      router.push('/admin');
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (!email || !password) {
        throw new Error('Please fill in both fields.');
      }

      const res = await api.post('/auth/login', { email, password });
      
      if (res.status === 'success' && res.token) {
        localStorage.setItem('token', res.token);
        localStorage.setItem('role', res.data.user.role);
        localStorage.setItem('username', res.data.user.name);
        
        router.push('/admin');
      } else {
        throw new Error('Incorrect credentials. Please verify your email/password.');
      }
    } catch (err: any) {
      setError(err.message || 'Login failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[500px] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl border border-slate-100 shadow-md">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold mx-auto shadow-md shadow-primary/20">
            <GraduationCap className="text-accent" size={26} />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-primary">Staff Portal Login</h2>
            <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-semibold">New ERA Convent School</p>
          </div>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-xl flex items-start space-x-3 text-xs animate-fade-in-up">
              <AlertCircle size={16} className="text-rose-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Authentication Failed</p>
                <p className="mt-1">{error}</p>
              </div>
            </div>
          )}

          <div className="rounded-md space-y-4">
            <div className="space-y-1">
              <label htmlFor="email-address" className="text-xs font-bold text-slate-700 block">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 text-slate-400" size={16} />
                <input
                  id="email-address"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md py-3 pl-10 pr-3 text-sm focus:outline-none focus:border-primary text-slate-800"
                  placeholder="name@neweraconvent.com"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="password" className="text-xs font-bold text-slate-700 block">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 text-slate-400" size={16} />
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md py-3 pl-10 pr-3 text-sm focus:outline-none focus:border-primary text-slate-800"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-md text-white bg-primary hover:bg-primary-hover focus:outline-none shadow-md transition-colors disabled:bg-slate-300"
            >
              {loading ? 'Authenticating Session...' : 'Sign In To Dashboard'}
            </button>
          </div>
        </form>

        <div className="text-center text-slate-400 text-xxs pt-4 border-t border-slate-100">
          <span>Security Lock enabled. Attempts are tracked via Audit logs.</span>
        </div>
      </div>
    </div>
  );
}
