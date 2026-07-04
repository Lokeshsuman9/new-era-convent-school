import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  GraduationCap,
  Calendar,
  Award,
  Users,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  CheckCircle,
  FileText,
  MapPin,
  Clock,
  Sparkles,
} from 'lucide-react';
import { api, getMediaUrl } from '@/services/api';

// Fallback Mock Data in case backend is offline
const MOCK_SECTIONS: Record<string, any> = {
  hero: {
    title: 'Welcome to New ERA Convent School',
    subtitle: 'Where Excellence Meets Education in Baran, Rajasthan',
    content: {
      description: 'Empowering students to achieve their full academic, social, and emotional potential through innovative learning, state-of-the-art infrastructure, and value-based education.',
      primaryButtonText: 'Admission Open 2026-27',
      primaryButtonLink: '/admission',
      secondaryButtonText: 'Explore Campus',
      secondaryButtonLink: '/facilities',
      bannerUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1200'
    }
  },
  principal_message: {
    title: "Principal's Message",
    subtitle: 'Nurturing Lifelong Learners',
    content: {
      name: 'Mrs. Rekha Sharma',
      photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
      message: 'At New ERA Convent School, we believe that education is not just about scoring marks but about building character and fostering curiosity. We provide an environment that challenges our students to reach their highest potential, enabling them to become responsible global citizens.'
    }
  },
  chairman_message: {
    title: "Chairman's Message",
    subtitle: 'Building a Strong Foundation',
    content: {
      name: 'Mr. R. C. Sharma',
      photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
      message: 'Our vision is to provide quality education that is accessible and futuristic. We have continuously upgraded our campus, classrooms, labs, and staff to prepare our children for the challenges of tomorrow while keeping them rooted in Indian values.'
    }
  },
  statistics: {
    title: 'School at a Glance',
    subtitle: 'Our accomplishments in numbers',
    content: [
      { label: 'Years of Excellence', value: '15+' },
      { label: 'Students Enrolled', value: '800+' },
      { label: 'Qualified Teachers', value: '35+' },
      { label: 'Smart Classrooms', value: '12' },
      { label: 'Labs & Facilities', value: '6+' }
    ]
  }
};

async function getHomepageData() {
  try {
    const res = await fetch('http://localhost:5000/api/cms/homepage', { cache: 'no-store' });
    if (!res.ok) throw new Error();
    const data = await res.json();
    if (data.status === 'success' && data.data.length > 0) {
      const sectionMap: Record<string, any> = {};
      data.data.forEach((sec: any) => {
        sectionMap[sec.sectionName] = sec;
      });
      return sectionMap;
    }
  } catch (e) {
    // Fail silently and return mock data
  }
  return MOCK_SECTIONS;
}

async function getLatestNewsAndNotices() {
  try {
    const newsRes = await fetch('http://localhost:5000/api/cms/news?limit=3', { cache: 'no-store' });
    const noticeRes = await fetch('http://localhost:5000/api/cms/notices?limit=3', { cache: 'no-store' });
    
    let news = [];
    let notices = [];

    if (newsRes.ok) {
      const d = await newsRes.json();
      news = d.data || [];
    }
    if (noticeRes.ok) {
      const d = await noticeRes.json();
      notices = d.data || [];
    }
    return { news, notices };
  } catch (e) {
    return { news: [], notices: [] };
  }
}

export default async function HomePage() {
  const sections = await getHomepageData();
  const { news, notices } = await getLatestNewsAndNotices();

  const hero = sections.hero || MOCK_SECTIONS.hero;
  const principal = sections.principal_message || MOCK_SECTIONS.principal_message;
  const chairman = sections.chairman_message || MOCK_SECTIONS.chairman_message;
  const stats = sections.statistics || MOCK_SECTIONS.statistics;

  const statItems = Array.isArray(stats.content) ? stats.content : MOCK_SECTIONS.statistics.content;

  const academicLevels = [
    { name: 'Pre-Primary School', age: '3 - 5 Years', desc: 'Interactive, playway learning using modern sensory toolkits to foster early development.', icon: Sparkles },
    { name: 'Primary School', age: 'Grade I - V', desc: 'Strong focus on core literacy, numeracy, science concepts, and values-based curriculum.', icon: BookOpen },
    { name: 'Middle School', age: 'Grade VI - VIII', desc: 'Introduction to advanced subjects, computing, laboratory activities, and creative arts.', icon: GraduationCap },
    { name: 'Secondary & Sr. Secondary', age: 'Grade IX - XII', desc: 'Coaching for Board Exams, specialized science/commerce streams, and practical labs.', icon: Award },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[500px] lg:h-[650px] w-full bg-slate-900 text-white flex items-center justify-center overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={getMediaUrl(hero.content?.bannerUrl || MOCK_SECTIONS.hero.content.bannerUrl)}
            alt="School Campus"
            className="w-full h-full object-cover opacity-30 object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-6 animate-fade-in-up">
            <span className="bg-accent text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider inline-flex items-center space-x-1">
              <Sparkles size={12} className="mr-1" />
              <span>Admissions Open 2026-27</span>
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white drop-shadow-md">
              {hero.title || MOCK_SECTIONS.hero.title}
            </h1>
            <p className="text-accent text-lg md:text-xl font-medium tracking-wide">
              {hero.subtitle || MOCK_SECTIONS.hero.subtitle}
            </p>
            <p className="text-slate-300 text-base md:text-lg max-w-xl leading-relaxed">
              {hero.content?.description || MOCK_SECTIONS.hero.content.description}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href={hero.content?.primaryButtonLink || '/admission'}
                className="bg-accent text-white px-8 py-3.5 rounded-full font-bold shadow-lg hover:bg-accent-hover hover:scale-105 transition-all duration-200"
              >
                {hero.content?.primaryButtonText || 'Admission Open'}
              </Link>
              <Link
                href={hero.content?.secondaryButtonLink || '/facilities'}
                className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-8 py-3.5 rounded-full font-bold backdrop-blur-sm transition-all duration-200"
              >
                {hero.content?.secondaryButtonText || 'Explore School'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Highlights Section */}
      <section className="bg-white py-12 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
            {statItems.map((stat: any, idx: number) => (
              <div key={idx} className="space-y-1">
                <div className="text-3xl md:text-4xl font-extrabold text-primary">{stat.value}</div>
                <div className="text-xs md:text-sm font-bold text-slate-500 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Welcome & Leadership Messages Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl font-extrabold text-primary tracking-tight">Our School Leadership</h2>
            <div className="w-12 h-1 bg-accent mx-auto"></div>
            <p className="text-slate-500 text-sm">Guided by wisdom and driven by innovation, meet the mentors shaping the future of our children.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Principal Card */}
            <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-8 flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-8 items-start relative hover:shadow-xl transition-all duration-300">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-xl overflow-hidden shrink-0 shadow-inner bg-slate-100 relative">
                <img
                  src={getMediaUrl(principal.content?.photoUrl || MOCK_SECTIONS.principal_message.content.photoUrl)}
                  alt={principal.content?.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-4">
                <span className="text-accent text-xs font-bold uppercase tracking-wider">
                  {principal.title}
                </span>
                <h3 className="text-xl font-bold text-primary">
                  {principal.content?.name}
                </h3>
                <p className="text-slate-500 text-xs italic">
                  &ldquo;{principal.content?.message}&rdquo;
                </p>
                <div className="pt-2">
                  <Link
                    href="/principal-message"
                    className="text-primary text-sm font-bold flex items-center hover:text-primary-hover space-x-1"
                  >
                    <span>Read Full Message</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Chairman Card */}
            <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-8 flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-8 items-start relative hover:shadow-xl transition-all duration-300">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-xl overflow-hidden shrink-0 shadow-inner bg-slate-100 relative">
                <img
                  src={getMediaUrl(chairman.content?.photoUrl || MOCK_SECTIONS.chairman_message.content.photoUrl)}
                  alt={chairman.content?.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-4">
                <span className="text-accent text-xs font-bold uppercase tracking-wider">
                  {chairman.title}
                </span>
                <h3 className="text-xl font-bold text-primary">
                  {chairman.content?.name}
                </h3>
                <p className="text-slate-500 text-xs italic">
                  &ldquo;{chairman.content?.message}&rdquo;
                </p>
                <div className="pt-2">
                  <Link
                    href="/chairman-message"
                    className="text-primary text-sm font-bold flex items-center hover:text-primary-hover space-x-1"
                  >
                    <span>Read Full Message</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-accent text-xs font-bold uppercase tracking-wider">Why New Era?</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight">
              Giving Your Child The Educational Advantage
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              We focus on building strong conceptual foundations combined with ethical values and creative thinking. Our modern facilities enable children to learn science, technology, and sports under professional guidance.
            </p>
            <div className="space-y-4 pt-2">
              <div className="flex items-center space-x-3">
                <CheckCircle className="text-accent shrink-0" size={20} />
                <span className="text-slate-700 font-semibold text-sm">Smart, Interactive Digital Classrooms</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="text-accent shrink-0" size={20} />
                <span className="text-slate-700 font-semibold text-sm">Highly Experienced and Dedicated Faculty</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="text-accent shrink-0" size={20} />
                <span className="text-slate-700 font-semibold text-sm">24x7 CCTV Secure Campus & Transport Facility</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:bg-slate-100/50 transition-colors duration-200">
              <ShieldCheck className="text-primary mb-4" size={32} />
              <h4 className="font-bold text-slate-800 text-base mb-2">Safe Environment</h4>
              <p className="text-xs text-slate-500">Secured perimeter with full surveillance, sanitization, and child safety guidelines.</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:bg-slate-100/50 transition-colors duration-200">
              <GraduationCap className="text-primary mb-4" size={32} />
              <h4 className="font-bold text-slate-800 text-base mb-2">Academic Excellence</h4>
              <p className="text-xs text-slate-500">Rigorous and activity-based curriculum ensuring high ranks in competitive olympiads.</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:bg-slate-100/50 transition-colors duration-200">
              <Users className="text-primary mb-4" size={32} />
              <h4 className="font-bold text-slate-800 text-base mb-2">Sports & Clubs</h4>
              <p className="text-xs text-slate-500">Dedicated facilities for cricket, athletics, yoga, dance, and creative clubs.</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:bg-slate-100/50 transition-colors duration-200">
              <BookOpen className="text-primary mb-4" size={32} />
              <h4 className="font-bold text-slate-800 text-base mb-2">Modern Labs</h4>
              <p className="text-xs text-slate-500">Air-conditioned IT centers and science centers for practical hand-on learning.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Programs */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-16">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-accent text-xs font-bold uppercase tracking-wider">Curriculum Programs</span>
            <h2 className="text-3xl font-extrabold text-primary tracking-tight">Academic Departments</h2>
            <div className="w-12 h-1 bg-accent mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {academicLevels.map((lvl) => (
              <div key={lvl.name} className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300 p-6 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mb-6">
                    <lvl.icon className="text-primary" size={24} />
                  </div>
                  <h3 className="font-bold text-slate-800 text-lg mb-2">{lvl.name}</h3>
                  <span className="text-accent text-xs font-bold block mb-4">{lvl.age}</span>
                  <p className="text-xs text-slate-500 leading-relaxed mb-6">{lvl.desc}</p>
                </div>
                <Link
                  href="/academics"
                  className="text-primary text-xs font-bold flex items-center hover:underline space-x-1"
                >
                  <span>Learn Curriculum</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News & Notices */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Latest News */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <h2 className="text-2xl font-extrabold text-primary tracking-tight">Latest News & Events</h2>
              <Link href="/news" className="text-slate-500 hover:text-primary text-xs font-bold flex items-center space-x-1">
                <span>View All News</span>
                <ArrowRight size={12} />
              </Link>
            </div>

            {news.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {news.map((item: any) => (
                  <article key={item.id} className="group border border-slate-100 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300">
                    <div className="h-48 w-full bg-slate-100 relative overflow-hidden">
                      <img
                        src={getMediaUrl(item.featuredImage)}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <span className="bg-slate-100 text-slate-600 text-xxs font-bold uppercase px-3 py-1 rounded-full">
                        {item.category}
                      </span>
                      <h3 className="font-bold text-slate-800 text-base leading-snug group-hover:text-primary transition-colors">
                        <Link href={`/news/s/${item.slug}`}>{item.title}</Link>
                      </h3>
                      <p className="text-slate-500 text-xs line-clamp-2">{item.summary}</p>
                      <div className="pt-2 flex items-center justify-between text-slate-400 text-xxs font-bold">
                        <span>{new Date(item.publishedAt || item.createdAt).toLocaleDateString()}</span>
                        <Link href={`/news/s/${item.slug}`} className="text-primary flex items-center space-x-0.5">
                          <span>Read</span>
                          <ArrowRight size={10} />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="bg-slate-50 text-slate-500 p-8 rounded-xl text-center text-xs">
                No recent news articles published. Check back later!
              </div>
            )}
          </div>

          {/* Notice Board */}
          <div className="lg:col-span-4 space-y-8">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <h2 className="text-2xl font-extrabold text-primary tracking-tight">Circulars Board</h2>
              <Link href="/notices" className="text-slate-500 hover:text-primary text-xs font-bold flex items-center space-x-1">
                <span>All Circulars</span>
                <ArrowRight size={12} />
              </Link>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-6">
              {notices.length > 0 ? (
                notices.map((notice: any) => (
                  <div key={notice.id} className="border-b border-slate-200/60 last:border-b-0 pb-4 last:pb-0 space-y-2">
                    <span className="text-accent text-xxs font-bold uppercase flex items-center space-x-1">
                      <Clock size={10} className="mr-1" />
                      <span>{new Date(notice.publishedAt || notice.createdAt).toLocaleDateString()}</span>
                    </span>
                    <h4 className="font-bold text-slate-800 text-sm leading-snug hover:text-primary transition-colors">
                      {notice.title}
                    </h4>
                    {notice.content && (
                      <p className="text-slate-500 text-xs line-clamp-2">{notice.content}</p>
                    )}
                    {notice.fileUrl && (
                      <a
                        href={`http://localhost:5000${notice.fileUrl}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline font-bold text-xxs inline-flex items-center space-x-1"
                      >
                        <FileText size={10} className="mr-1" />
                        <span>Download PDF Attachment</span>
                      </a>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-slate-500 text-xs text-center py-6">
                  No active notices or circulars.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>



      {/* Call to action section */}
      <section className="bg-primary text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-primary to-blue-950 opacity-90 z-0"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Shape Your Child\'s Future Today</h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto leading-relaxed">
            Admissions are open for the academic session 2026-27. Enroll your child in New Era and unlock a pathway of intellectual growth, discipline, and success.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/admission"
              className="bg-accent text-white px-8 py-3.5 rounded-full font-bold shadow-lg hover:bg-accent-hover transition-colors"
            >
              Start Admission Process
            </Link>
            <Link
              href="/contact"
              className="bg-white text-primary px-8 py-3.5 rounded-full font-bold shadow-lg hover:bg-slate-100 transition-colors"
            >
              Contact Office
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
