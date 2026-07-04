import React from 'react';
import { Mail, GraduationCap, Clock, Award, ShieldAlert, Sparkles, BookOpen } from 'lucide-react';
import { getMediaUrl } from '@/services/api';

const MOCK_FACULTY = [
  {
    id: '1',
    name: 'Mr. Sunil Mehta',
    designation: 'Senior PGT Mathematics',
    department: 'Mathematics',
    qualification: 'M.Sc. Mathematics, B.Ed.',
    experience: '12 Years',
    email: 'sunil.maths@neweraconvent.com',
    bio: 'Passionate mathematician specializing in secondary & senior secondary coaching for board exams.',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: '2',
    name: 'Mrs. Neha Sen',
    designation: 'TGT Science',
    department: 'Science',
    qualification: 'B.Sc. Chemistry, B.Ed.',
    experience: '6 Years',
    email: 'neha.science@neweraconvent.com',
    bio: 'Inspiring scientific thinking and hands-on laboratory experiences for middle school classes.',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
  }
];

async function getFacultyList() {
  try {
    const res = await fetch('http://localhost:5000/api/cms/faculty', { cache: 'no-store' });
    if (!res.ok) throw new Error();
    const data = await res.json();
    if (data.status === 'success') {
      return data.data || [];
    }
  } catch (e) {
    // Return mock fallback
  }
  return MOCK_FACULTY;
}

export default async function AcademicsPage() {
  const facultyList = await getFacultyList();

  const methods = [
    { title: 'Interactive Learning', desc: 'Engaging classroom interactions using multimedia screens and digital models to explain concepts.' },
    { title: 'Laboratory Practices', desc: 'Encouraging hands-on experiments in our science and computing labs from grade VI upward.' },
    { title: 'Regular Assessment', desc: 'Unit tests, periodic evaluations, and PTMs to track and support candidate performance.' },
  ];

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 md:px-8 space-y-16">
      {/* Overview */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-accent text-xs font-bold uppercase tracking-wider">Academics Curriculum</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-primary tracking-tight">
          Learning & Methodologies
        </h1>
        <p className="text-slate-500 text-sm leading-relaxed">
          We offer a comprehensive curriculum designed to prepare children for boards and higher studies. We blend strict concepts, digital Smart Class learning, and character mentoring in daily school timings.
        </p>
      </div>

      {/* Teaching Methodology */}
      <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm space-y-8">
        <h2 className="text-2xl font-bold text-primary border-b border-slate-100 pb-3">Teaching Methodologies</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {methods.map((m, idx) => (
            <div key={idx} className="space-y-3">
              <span className="text-accent font-extrabold text-lg">0{idx + 1}</span>
              <h4 className="font-bold text-slate-800 text-sm">{m.title}</h4>
              <p className="text-slate-500 text-xs leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Classes Structure */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-primary border-b border-slate-100 pb-3">Curriculum Framework</h2>
        <div className="space-y-4 text-xs text-slate-600">
          <div className="bg-slate-50 p-5 rounded-xl border border-slate-200/50 flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
            <div>
              <h4 className="font-bold text-slate-800 text-sm">Primary Curriculum (Grade I - V)</h4>
              <p className="text-slate-500 mt-1">Focuses on building strong foundations in languages (Hindi, English), Mathematics, and Environmental Science (EVS).</p>
            </div>
            <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full font-bold">Languages, Maths, EVS</span>
          </div>

          <div className="bg-slate-50 p-5 rounded-xl border border-slate-200/50 flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
            <div>
              <h4 className="font-bold text-slate-800 text-sm">Middle & Secondary (Grade VI - X)</h4>
              <p className="text-slate-500 mt-1">Core sciences (Physics, Chemistry, Biology), Social Sciences, Mathematics, IT, and Sanskit/Third Language.</p>
            </div>
            <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full font-bold">Sciences, Social Studies, Computers</span>
          </div>

          <div className="bg-slate-50 p-5 rounded-xl border border-slate-200/50 flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
            <div>
              <h4 className="font-bold text-slate-800 text-sm">Senior Secondary (Grade XI - XII)</h4>
              <p className="text-slate-500 mt-1">Stream specific selections: Science (Physics, Chemistry, Maths/Biology) & Commerce (Accountancy, Business Studies, Economics).</p>
            </div>
            <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full font-bold">Science & Commerce Streams</span>
          </div>
        </div>
      </div>

      {/* Faculty List */}
      <div className="space-y-8 border-t border-slate-100 pt-16">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <h2 className="text-2xl font-bold text-primary">Meet Our Faculty</h2>
          <div className="w-12 h-1 bg-accent mx-auto"></div>
          <p className="text-slate-500 text-xs">Our team of experienced educators is dedicated to bringing out the best in every child.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {facultyList.map((member: any) => (
            <div key={member.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 items-start hover:shadow-md transition-shadow duration-300">
              <div className="w-24 h-24 sm:w-28 sm:h-28 bg-slate-100 rounded-xl overflow-hidden shrink-0 shadow-inner relative">
                {member.photoUrl ? (
                  <img
                    src={getMediaUrl(member.photoUrl)}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-primary/5 text-primary">
                    <GraduationCap size={32} />
                  </div>
                )}
              </div>
              <div className="space-y-2 flex-grow">
                <span className="bg-accent/10 text-accent text-xxs font-bold uppercase px-3 py-1 rounded-full">
                  {member.department}
                </span>
                <h4 className="font-bold text-slate-800 text-base">{member.name}</h4>
                <p className="text-primary text-xs font-semibold">{member.designation}</p>
                <div className="text-slate-500 text-xxs space-y-1 mt-2">
                  <p><strong>Qualifications:</strong> {member.qualification}</p>
                  <p><strong>Experience:</strong> {member.experience}</p>
                </div>
                {member.email && (
                  <a
                    href={`mailto:${member.email}`}
                    className="text-primary hover:underline text-xxs flex items-center space-x-1 mt-3"
                  >
                    <Mail size={12} className="mr-1 text-accent" />
                    <span>{member.email}</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
