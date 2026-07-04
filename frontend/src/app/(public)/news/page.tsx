import React from 'react';
import Link from 'next/link';
import { ArrowRight, Clock, BookOpen } from 'lucide-react';
import { getMediaUrl } from '@/services/api';

const MOCK_NEWS = [
  {
    id: '1',
    title: 'Admissions Open for Session 2026-2027',
    slug: 'admissions-open-2026-2027',
    summary: 'Registration forms are now available online and offline for Playgroup to Grade XII.',
    featuredImage: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=600',
    category: 'Admissions',
    publishedAt: '2026-06-25',
  },
  {
    id: '2',
    title: 'Annual Sports Day Celebration 2026',
    slug: 'annual-sports-day-celebration-2026',
    summary: 'Students displayed athletic excellence, teamwork, and sportsmanship on the sports day.',
    featuredImage: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=600',
    category: 'Sports',
    publishedAt: '2026-05-18',
  }
];

async function getNews() {
  try {
    const res = await fetch('http://localhost:5000/api/cms/news', { next: { revalidate: 60 } });
    if (!res.ok) throw new Error();
    const data = await res.json();
    if (data.status === 'success') {
      return data.data || [];
    }
  } catch (e) {
    // Fail silently and return mock news
  }
  return MOCK_NEWS;
}

export default async function NewsPage() {
  const newsList = await getNews();

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 md:px-8 space-y-16">
      {/* Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-accent text-xs font-bold uppercase tracking-wider">Bulletin News</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-primary tracking-tight">
          School News & Events
        </h1>
        <p className="text-slate-500 text-sm">
          Keep track of our accomplishments, olympiad updates, sports matches, and special celebrations happening inside the school campus.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {newsList.map((item: any) => (
          <article key={item.id} className="group bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="h-52 w-full bg-slate-100 relative overflow-hidden">
              <img
                src={getMediaUrl(item.featuredImage)}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-6 space-y-4">
              <span className="bg-primary/5 text-primary text-xxs font-bold uppercase px-3 py-1 rounded-full">
                {item.category}
              </span>
              <h3 className="font-bold text-slate-800 text-base leading-snug group-hover:text-primary transition-colors">
                <Link href={`/news/s/${item.slug}`}>{item.title}</Link>
              </h3>
              <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed">{item.summary}</p>
              <div className="border-t border-slate-100 pt-4 flex items-center justify-between text-slate-400 text-xxs font-bold">
                <span className="flex items-center space-x-1">
                  <Clock size={12} className="mr-0.5" />
                  <span>{new Date(item.publishedAt || item.createdAt).toLocaleDateString()}</span>
                </span>
                <Link href={`/news/s/${item.slug}`} className="text-primary flex items-center space-x-0.5">
                  <span>Read Article</span>
                  <ArrowRight size={10} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
