'use client';

import React, { useState, useEffect } from 'react';
import { api } from '@/services/api';
import {
  Users,
  Mail,
  ImageIcon,
  Download,
  AlertCircle,
  Clock,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>({
    totalEnquiries: 0,
    newEnquiries: 0,
    facultyCount: 0,
    newsCount: 0,
    eventCount: 0,
    galleryCount: 0,
    downloadsCount: 0,
  });
  const [recentLogs, setRecentLogs] = useState<any[]>([]);
  const [recentEnquiries, setRecentEnquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/cms/admin-stats');
        if (response.status === 'success') {
          setStats(response.data.stats);
          setRecentLogs(response.data.recentLogs);
          setRecentEnquiries(response.data.recentEnquiries);
        }
      } catch (err: any) {
        setError(err.message || 'Failed to fetch dashboard statistics.');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[50vh] flex-col space-y-2">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xxs text-slate-500 font-medium">Loading Dashboard statistics...</p>
      </div>
    );
  }

  const statCards = [
    { label: 'New Enquiries', value: stats.newEnquiries, icon: Mail, bg: 'bg-amber-500/10 text-amber-600 border-amber-500/20' },
    { label: 'Total Enquiries', value: stats.totalEnquiries, icon: Mail, bg: 'bg-primary/10 text-primary border-primary/20' },
    { label: 'Active Faculty', value: stats.facultyCount, icon: Users, bg: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' },
    { label: 'News Articles', value: stats.newsCount, icon: Sparkles, bg: 'bg-violet-500/10 text-violet-600 border-violet-500/20' },
    { label: 'Downloads Uploads', value: stats.downloadsCount, icon: Download, bg: 'bg-rose-500/10 text-rose-600 border-rose-500/20' },
  ];

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        {statCards.map((c) => (
          <div key={c.label} className={`bg-white border rounded-2xl p-5 flex flex-col justify-between space-y-3 ${c.bg.split(' ')[2]}`}>
            <div className="flex justify-between items-center">
              <span className="text-xxs font-bold uppercase tracking-wider text-slate-500">{c.label}</span>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${c.bg.split(' ')[0]}`}>
                <c.icon size={16} />
              </div>
            </div>
            <div className="text-2xl md:text-3xl font-extrabold text-slate-800">{c.value}</div>
          </div>
        ))}
      </div>

      {/* Grid of Logs and Enquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Enquiries */}
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between">
          <div>
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-extrabold text-slate-800 text-sm tracking-tight uppercase">Recent Enquiries</h3>
              <Link href="/admin/enquiries" className="text-primary hover:underline text-xxs font-bold">
                View All Enquiries
              </Link>
            </div>

            <div className="divide-y divide-slate-100">
              {recentEnquiries.length > 0 ? (
                recentEnquiries.map((enq) => (
                  <div key={enq.id} className="p-4 hover:bg-slate-50/50 flex justify-between items-start text-xs">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-slate-800">{enq.name}</span>
                        <span className="bg-slate-100 text-slate-500 text-xxs px-2 py-0.5 rounded-full font-bold uppercase">
                          {enq.type}
                        </span>
                      </div>
                      <p className="text-slate-500 text-xxs truncate max-w-[250px] sm:max-w-md">{enq.subject || enq.message}</p>
                    </div>
                    <span className="text-slate-400 text-xxs font-semibold">
                      {new Date(enq.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-slate-400 text-xs">No recent form enquiries submitted.</div>
              )}
            </div>
          </div>
        </div>

        {/* Audit Logs */}
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between">
          <div>
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-extrabold text-slate-800 text-sm tracking-tight uppercase">Security Audit Logs</h3>
              <span className="text-slate-400 text-xxs font-bold uppercase">Monitoring active</span>
            </div>

            <div className="divide-y divide-slate-100">
              {recentLogs.length > 0 ? (
                recentLogs.map((log) => (
                  <div key={log.id} className="p-4 hover:bg-slate-50/50 flex items-start space-x-3 text-xs">
                    <Clock size={16} className="text-slate-400 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <p className="text-slate-700">
                        <strong className="text-slate-800">{log.user?.name || 'System'}</strong>: {log.details}
                      </p>
                      <span className="text-slate-400 text-xxs">
                        {new Date(log.createdAt).toLocaleString()} • IP: {log.ipAddress || 'Internal'}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-slate-400 text-xs">No recent administrative action logged.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
