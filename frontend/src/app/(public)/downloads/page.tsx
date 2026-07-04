import React from 'react';
import { FileDown, Calendar, GraduationCap, Award, BookOpen, Clock, FileText } from 'lucide-react';

const MOCK_DOWNLOADS = [
  {
    id: '1',
    title: 'Admission Registration Form 2026-27',
    description: 'Official application form for enrollment from Nursery to Grade XII.',
    category: 'Admission Form',
    fileUrl: '/documents/admission_form_2026.pdf',
    fileType: 'PDF',
    fileSize: '450 KB',
    downloadCount: 154,
  },
  {
    id: '2',
    title: 'School Fee Structure Circular',
    description: 'Installments breakdown, fee guidelines, and school bank account details.',
    category: 'Fee Structure',
    fileUrl: '/documents/fee_structure_2026.pdf',
    fileType: 'PDF',
    fileSize: '210 KB',
    downloadCount: 98,
  },
  {
    id: '3',
    title: 'Yearly Holiday Calendar 2026-27',
    description: 'Official school list of national holidays, winter/summer vacations and PTM dates.',
    category: 'Holiday List',
    fileUrl: '/documents/holiday_list_2026.pdf',
    fileType: 'PDF',
    fileSize: '120 KB',
    downloadCount: 45,
  }
];

async function getDownloads() {
  try {
    const res = await fetch('http://localhost:5000/api/cms/downloads', { cache: 'no-store' });
    if (!res.ok) throw new Error();
    const data = await res.json();
    if (data.status === 'success') {
      return data.data || [];
    }
  } catch (e) {
    // Silent fail
  }
  return MOCK_DOWNLOADS;
}

export default async function DownloadsPage() {
  const downloads = await getDownloads();

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 md:px-8 space-y-16">
      {/* Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-accent text-xs font-bold uppercase tracking-wider">Downloads Desk</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-primary tracking-tight">
          Documents & Booklets
        </h1>
        <p className="text-slate-500 text-sm">
          Access and download essential school documents including registration formats, fee sheets, holiday calendars, and academic circulars below.
        </p>
      </div>

      {/* Downloads list */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="divide-y divide-slate-100">
          {downloads.map((doc: any) => (
            <div key={doc.id} className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 hover:bg-slate-50/50 transition-colors duration-150">
              <div className="space-y-2 flex-grow">
                <div className="flex items-center space-x-2">
                  <span className="bg-primary/5 text-primary text-xxs font-bold uppercase px-2.5 py-1 rounded-md">
                    {doc.category}
                  </span>
                  <span className="text-slate-400 text-xxs font-semibold">
                    {doc.fileType} • {doc.fileSize}
                  </span>
                </div>
                <h4 className="font-bold text-slate-800 text-sm">{doc.title}</h4>
                <p className="text-slate-500 text-xs">{doc.description}</p>
              </div>
              <div className="shrink-0 pt-1 sm:pt-0">
                <a
                  href={`http://localhost:5000${doc.fileUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary text-white py-2 px-5 rounded-md text-xs font-bold flex items-center space-x-2 hover:bg-primary-hover shadow-sm transition-colors duration-150"
                >
                  <FileDown size={14} />
                  <span>Download Document</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
