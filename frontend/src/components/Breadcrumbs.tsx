'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs() {
  const pathname = usePathname();

  if (pathname === '/') return null;

  const paths = pathname.split('/').filter(Boolean);

  return (
    <div className="bg-slate-50 border-b border-slate-100 py-3 px-4 md:px-8">
      <nav className="max-w-7xl mx-auto flex items-center space-x-2 text-xs md:text-sm text-slate-500 font-medium">
        <Link href="/" className="flex items-center text-slate-400 hover:text-primary transition-colors">
          <Home size={14} className="mr-1" />
          <span>Home</span>
        </Link>

        {paths.map((path, index) => {
          const href = `/${paths.slice(0, index + 1).join('/')}`;
          const isLast = index === paths.length - 1;
          const label = path
            .replace(/-/g, ' ')
            .replace(/\b\w/g, (char) => char.toUpperCase());

          return (
            <React.Fragment key={path}>
              <ChevronRight size={12} className="text-slate-300" />
              {isLast ? (
                <span className="text-slate-800 font-bold truncate max-w-[200px] sm:max-w-none">
                  {label}
                </span>
              ) : (
                <Link href={href} className="hover:text-primary transition-colors">
                  {label}
                </Link>
              )}
            </React.Fragment>
          );
        })}
      </nav>
    </div>
  );
}
