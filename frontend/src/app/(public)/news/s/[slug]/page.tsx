import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Clock, Calendar, User, BookOpen } from 'lucide-react';
import { getMediaUrl } from '@/services/api';

const MOCK_ARTICLES: Record<string, any> = {
  'admissions-open-2026-2027': {
    title: 'Admissions Open for Session 2026-2027',
    summary: 'Registration forms are now available online and offline for Playgroup to Grade XII.',
    content: 'New ERA Convent School, Baran is pleased to announce admissions open for the academic session 2026-2027. We offer state-of-the-art smart classrooms, fully equipped computer and science laboratories, sports facilities, and a dedicated team of educators. Parents can download the admission form from our downloads section or visit the school office during working hours.',
    featuredImage: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800',
    category: 'Admissions',
    publishedAt: '2026-06-25',
  },
  'annual-sports-day-celebration-2026': {
    title: 'Annual Sports Day Celebration 2026',
    summary: 'Students displayed athletic excellence, teamwork, and sportsmanship on the sports day.',
    content: 'The Annual Sports Meet of New ERA Convent School concluded with great enthusiasm. Students competed in various events including track races, relay runs, long jump, and group displays. The event was inaugurated by the Chief Guest, followed by house-wise march pasts. Blue House bagged the Overall Championship Trophy this year.',
    featuredImage: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800',
    category: 'Sports',
    publishedAt: '2026-05-18',
  }
};

async function getNewsBySlug(slug: string) {
  try {
    const res = await fetch(`http://localhost:5000/api/cms/news/s/${slug}`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error();
    const data = await res.json();
    if (data.status === 'success') {
      return data.data;
    }
  } catch (e) {
    // Fail silently
  }
  return MOCK_ARTICLES[slug];
}

interface NewsDetailProps {
  params: Promise<{ slug: string }>;
}

export default async function NewsDetailPage({ params }: NewsDetailProps) {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);

  if (!article) {
    return (
      <div className="max-w-xl mx-auto py-24 px-4 text-center space-y-6">
        <h2 className="text-2xl font-bold text-slate-800">Article Not Found</h2>
        <p className="text-slate-500 text-sm">The news article you are requesting does not exist or has been archived.</p>
        <Link href="/news" className="text-primary hover:underline font-bold inline-flex items-center space-x-1">
          <ArrowLeft size={14} className="mr-1" />
          <span>Back to Bulletin board</span>
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto py-12 px-4 md:px-8 space-y-8 animate-fade-in-up">
      {/* Top action links */}
      <Link href="/news" className="text-slate-500 hover:text-primary text-xs font-bold inline-flex items-center space-x-1">
        <ArrowLeft size={14} className="mr-1" />
        <span>Back to School News</span>
      </Link>

      {/* Main image */}
      <div className="h-[300px] sm:h-[450px] w-full rounded-2xl overflow-hidden relative shadow-md bg-slate-100">
        <img
          src={getMediaUrl(article.featuredImage)}
          alt={article.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Metadata */}
      <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500">
        <span className="bg-primary/5 text-primary uppercase py-1 px-3 rounded-full">
          {article.category}
        </span>
        <span className="flex items-center space-x-1">
          <Clock size={14} className="text-accent shrink-0" />
          <span>{new Date(article.publishedAt || article.createdAt).toLocaleDateString()}</span>
        </span>
        <span className="flex items-center space-x-1">
          <User size={14} className="text-accent shrink-0" />
          <span>Admin Desk</span>
        </span>
      </div>

      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-2xl sm:text-4xl font-extrabold text-primary leading-tight">
          {article.title}
        </h1>
        <p className="text-slate-500 font-medium text-sm border-l-2 border-accent pl-3 italic">
          {article.summary}
        </p>
      </div>

      {/* Content body */}
      <div className="prose max-w-none text-slate-700 text-sm leading-relaxed whitespace-pre-line pt-4 border-t border-slate-100">
        {article.content}
      </div>
    </article>
  );
}
