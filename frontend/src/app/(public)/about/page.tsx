import React from 'react';
import { Target, Compass, Award, BookOpen, Clock, Heart, Users } from 'lucide-react';

async function getPageContent() {
  try {
    const res = await fetch('http://localhost:5000/api/cms/pages/s/about', { cache: 'no-store' });
    if (!res.ok) throw new Error();
    const data = await res.json();
    if (data.status === 'success') {
      return data.data;
    }
  } catch (e) {}
  return null;
}

export default async function AboutPage() {
  const page = await getPageContent();
  const values = [
    { title: 'Academic Rigor', desc: 'Encouraging strong concept comprehension and high intellectual performance.', icon: BookOpen },
    { title: 'Moral integrity', desc: 'Instilling accountability, character, and discipline in daily student actions.', icon: Heart },
    { title: 'Holistic Development', desc: 'Promoting competitive sports, team spirit, arts, and creative clubs.', icon: Target },
    { title: 'Innovation', desc: 'Employing modern smart-classes, digital setups, and computing tools.', icon: Compass },
  ];

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 md:px-8 space-y-16">
      {/* Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-accent text-xs font-bold uppercase tracking-wider">About Our School</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-primary tracking-tight">
          {page?.title || 'Nurturing Minds Since 2011'}
        </h1>
        {page?.content ? (
          <div 
            className="text-slate-500 text-sm leading-relaxed space-y-4 text-left border border-slate-200/50 bg-slate-50/50 p-6 rounded-2xl"
            dangerouslySetInnerHTML={{ __html: page.content }}
          />
        ) : (
          <p className="text-slate-500 text-sm leading-relaxed">
            Welcome to New ERA Convent School, Baran. Established with a vision to deliver premium, accessible, and futuristic education, we are a leading private co-educational school offering values-based learning in Rajasthan.
          </p>
        )}
      </div>

      {/* History & Journey Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-primary">Our Rich History</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            New ERA Convent School was founded in Baran to address the growing demand for modern english medium education that preserves cultural values. Starting as a small primary school, we have grown into a fully structured institution serving hundreds of families across Baran.
          </p>
          <p className="text-slate-600 text-sm leading-relaxed">
            Over the years, we have continuously upgraded our labs, established modern smart classrooms, hired dedicated state board and central curriculum experts, and created sports arenas that allow children to excel in both indoor and outdoor sports.
          </p>
        </div>
        <div className="bg-slate-100/60 p-8 rounded-2xl border border-slate-200/50 space-y-6">
          <h3 className="font-bold text-slate-800 text-base">Key Milestones</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <span className="font-extrabold text-primary text-sm mt-0.5 shrink-0">2011</span>
              <div>
                <h5 className="font-bold text-slate-700 text-xs">Foundation Year</h5>
                <p className="text-slate-500 text-xxs">Inaugurated with early pre-primary wings and standard classrooms.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="font-extrabold text-primary text-sm mt-0.5 shrink-0">2016</span>
              <div>
                <h5 className="font-bold text-slate-700 text-xs">Infrastructure Extension</h5>
                <p className="text-slate-500 text-xxs">Expanded campus, built modern Science Laboratories and a library.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="font-extrabold text-primary text-sm mt-0.5 shrink-0">2021</span>
              <div>
                <h5 className="font-bold text-slate-700 text-xs">Smart Education Push</h5>
                <p className="text-slate-500 text-xxs">Installed digital projectors, interactive boards, and robust CCTV.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Vision & Mission Banner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-primary text-white p-8 rounded-2xl space-y-4 relative overflow-hidden shadow-md">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full translate-x-8 -translate-y-8"></div>
          <h3 className="text-xl font-bold text-accent">Our Vision</h3>
          <p className="text-slate-300 text-xs leading-relaxed">
            To be a globally recognized educational institute that inspires children to discover their full potential, instills critical thinking skills, and empowers them to become compassionate, ethical, and highly contributing members of society.
          </p>
        </div>
        <div className="bg-slate-900 text-white p-8 rounded-2xl space-y-4 relative overflow-hidden shadow-md">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full translate-x-8 -translate-y-8"></div>
          <h3 className="text-xl font-bold text-accent">Our Mission</h3>
          <p className="text-slate-300 text-xs leading-relaxed">
            To provide high-quality learning materials, smart digital technologies, and competitive sports programs in a safe and supportive community environment. We strive to maintain standard teacher-to-student ratios to ensure personalized academic growth.
          </p>
        </div>
      </div>

      {/* Core Values */}
      <div className="space-y-8 border-t border-slate-100 pt-16">
        <h2 className="text-2xl font-bold text-primary text-center">Our Core Values</h2>
        <div className="w-12 h-1 bg-accent mx-auto mb-10"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v) => (
            <div key={v.title} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm text-center space-y-3">
              <div className="w-12 h-12 bg-slate-50 text-primary mx-auto flex items-center justify-center rounded-xl">
                <v.icon size={22} className="text-primary" />
              </div>
              <h4 className="font-bold text-slate-800 text-sm">{v.title}</h4>
              <p className="text-slate-500 text-xs leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
