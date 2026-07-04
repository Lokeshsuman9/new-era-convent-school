import React from 'react';
import { Calendar, FileText, Bell, Clock, FileDown } from 'lucide-react';

const MOCK_NOTICES = [
  {
    id: '1',
    title: 'Summer Vacation Circular 2026',
    content: 'Dear Parents, the school will remain closed for summer vacations from May 15th to June 30th, 2026. Online homework tasks will be uploaded weekly.',
    category: 'CIRCULAR',
    fileUrl: '/documents/summer_vacation_circular_2026.pdf',
    publishedAt: '2026-05-10',
  },
  {
    id: '2',
    title: 'PTM Schedule for Periodic Test I',
    content: 'Parent Teacher Meeting (PTM) for PT-I results is scheduled on Saturday, July 18th, 2026. Timings: 8:30 AM to 11:30 AM. Kindly adhere to the schedule.',
    category: 'NOTICE',
    fileUrl: null,
    publishedAt: '2026-07-01',
  }
];

async function getNotices() {
  try {
    const res = await fetch('http://localhost:5000/api/cms/notices', { cache: 'no-store' });
    if (!res.ok) throw new Error();
    const data = await res.json();
    if (data.status === 'success') {
      return data.data || [];
    }
  } catch (e) {
    // Fail silently and return mock notices
  }
  return MOCK_NOTICES;
}

export default async function NoticesPage() {
  const notices = await getNotices();

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 md:px-8 space-y-16">
      {/* Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-accent text-xs font-bold uppercase tracking-wider">Notice Board</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-primary tracking-tight">
          Notices & Official Circulars
        </h1>
        <p className="text-slate-500 text-sm">
          Stay informed about school updates, examination routines, closures, and holiday declarations via our active bulletin boards.
        </p>
      </div>

      {/* Grid of notices */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {notices.map((notice: any) => (
          <div key={notice.id} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between space-y-6 hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="bg-primary/5 text-primary text-xxs font-bold uppercase px-3 py-1 rounded-full">
                  {notice.category}
                </span>
                <span className="text-slate-400 text-xxs font-semibold flex items-center space-x-1">
                  <Clock size={12} className="mr-1 text-accent" />
                  <span>{new Date(notice.publishedAt).toLocaleDateString()}</span>
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-800 leading-snug">{notice.title}</h3>
              <p className="text-slate-600 text-xs leading-relaxed">{notice.content}</p>
            </div>
            
            {notice.fileUrl && (
              <div className="border-t border-slate-100 pt-4 mt-2">
                <a
                  href={`http://localhost:5000${notice.fileUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline text-xs font-bold inline-flex items-center space-x-1.5"
                >
                  <FileDown size={14} className="text-accent shrink-0" />
                  <span>Download PDF Circular</span>
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
