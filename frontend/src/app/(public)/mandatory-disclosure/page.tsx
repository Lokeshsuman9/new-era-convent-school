import React from 'react';
import { ShieldAlert, FileText, FileDown } from 'lucide-react';

const MANDATORY_DOCS = [
  { name: 'Affiliation Certificate / Extension of Affiliation', fileUrl: '#' },
  { name: 'Society Registration Certificate / Trust Deed', fileUrl: '#' },
  { name: 'No Objection Certificate (NOC) from State Govt', fileUrl: '#' },
  { name: 'Recognition Certificate under RTE Act, 2009', fileUrl: '#' },
  { name: 'Building Safety Certificate (as per National Building Code)', fileUrl: '#' },
  { name: 'Fire Safety Certificate from Fire Dept', fileUrl: '#' },
  { name: 'DEO Certificate for CBSE Affiliation Verification', fileUrl: '#' },
  { name: 'Water Health & Sanitation Certificate from District Health Officer', fileUrl: '#' }
];

async function getPageContent() {
  try {
    const res = await fetch('http://localhost:5000/api/cms/pages/s/mandatory-disclosure', { cache: 'no-store' });
    if (!res.ok) throw new Error();
    const data = await res.json();
    if (data.status === 'success') {
      return data.data;
    }
  } catch (e) {}
  return null;
}

export default async function MandatoryDisclosurePage() {
  const page = await getPageContent();

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 md:px-8 space-y-16">
      {/* Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-accent text-xs font-bold uppercase tracking-wider">Statutory Mandates</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-primary tracking-tight">
          {page?.title || 'Mandatory Disclosure'}
        </h1>
        {page?.content ? (
          <div 
            className="text-slate-500 text-sm leading-relaxed space-y-4 text-left border border-slate-200/50 bg-slate-50/50 p-6 rounded-2xl"
            dangerouslySetInnerHTML={{ __html: page.content }}
          />
        ) : (
          <p className="text-slate-500 text-sm">
            In compliance with education board guidelines (CBSE / State Department), public review copies of all safety certifications, society registries, and school affiliations are listed below.
          </p>
        )}
      </div>

      {/* Grid of Docs */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden max-w-4xl mx-auto">
        <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center space-x-3 text-primary">
          <ShieldAlert size={20} className="text-accent" />
          <span className="font-bold text-sm">A: Documents and Information Copies</span>
        </div>
        <div className="divide-y divide-slate-100 text-xs">
          {MANDATORY_DOCS.map((doc, idx) => (
            <div key={idx} className="p-4 flex justify-between items-center hover:bg-slate-50/50 transition-colors">
              <div className="flex items-center space-x-3 text-slate-700 font-semibold">
                <span className="text-slate-400 font-bold">{idx + 1}.</span>
                <span className="truncate max-w-[250px] sm:max-w-none">{doc.name}</span>
              </div>
              <a
                href={doc.fileUrl}
                className="text-primary hover:underline font-bold flex items-center space-x-1 shrink-0 ml-4"
              >
                <FileDown size={14} className="text-accent mr-0.5" />
                <span>Download PDF</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
