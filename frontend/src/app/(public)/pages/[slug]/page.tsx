import React from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Clock } from 'lucide-react';

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getPageBySlug(slug: string) {
  try {
    const res = await fetch(`http://localhost:5000/api/cms/pages/s/${slug}`, { cache: 'no-store' });
    if (!res.ok) throw new Error();
    const data = await res.json();
    if (data.status === 'success') {
      return data.data;
    }
  } catch (e) {
    // Fail silently
  }
  return null;
}

export default async function CustomDynamicPage({ params }: PageProps) {
  const { slug } = await params;
  const page = await getPageBySlug(slug);

  if (!page) {
    return (
      <div className="max-w-xl mx-auto py-24 px-4 text-center space-y-6">
        <h2 className="text-2xl font-bold text-slate-800">Page Not Found</h2>
        <p className="text-slate-500 text-sm">The requested page does not exist or has been archived by the administrator.</p>
        <Link href="/" className="text-primary hover:underline font-bold inline-flex items-center space-x-1">
          <ArrowLeft size={14} className="mr-1" />
          <span>Back to Home</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 md:px-8 space-y-8 animate-fade-in-up">
      {/* Top Breadcrumb */}
      <Link href="/" className="text-slate-500 hover:text-primary text-xs font-bold inline-flex items-center space-x-1">
        <ArrowLeft size={14} className="mr-1" />
        <span>Back to Home</span>
      </Link>

      {/* Header card */}
      <div className="bg-slate-50 border border-slate-200/60 p-6 md:p-8 rounded-2xl flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-primary font-bold text-xxs uppercase tracking-wider">
            <BookOpen size={14} className="text-accent" />
            <span>School Info Page</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-primary tracking-tight">
            {page.title}
          </h1>
        </div>
        <div className="flex items-center space-x-2 text-slate-400 text-xxs font-bold uppercase tracking-wider">
          <Clock size={14} className="text-slate-400" />
          <span>Updated: {new Date(page.updatedAt || page.createdAt).toLocaleDateString()}</span>
        </div>
      </div>

      {/* Page content - supports rich HTML body */}
      <div 
        className="prose prose-slate max-w-none text-slate-700 text-sm leading-relaxed space-y-6 pt-4 font-medium"
        dangerouslySetInnerHTML={{ __html: page.content }}
      />
    </div>
  );
}
