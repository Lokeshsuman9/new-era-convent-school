'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Menu,
  X,
  Phone,
  Mail,
  Search,
  User,
  GraduationCap,
  Calendar,
  BookOpen,
  FileText,
  MapPin,
} from 'lucide-react';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [dynamicPages, setDynamicPages] = useState<any[]>([]);

  useEffect(() => {
    const fetchPages = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/cms/pages');
        const data = await res.json();
        if (data.status === 'success') {
          setDynamicPages(data.data.filter((p: any) => p.showInHeader));
        }
      } catch (e) {
        // Fail silently
      }
    };
    fetchPages();
  }, []);

  // Check if admin is logged in (client-side only)
  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    if (token && (role === 'SUPER_ADMIN' || role === 'ADMIN' || role === 'PRINCIPAL' || role === 'OFFICE_STAFF')) {
      setIsAdmin(true);
    }
  }, []);

  // Listen to scroll to stick header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close drawer on path change
  useEffect(() => {
    setMobileMenuOpen(false);
    setShowSearch(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Academics', href: '/academics' },
    { name: 'Admissions', href: '/admission' },
    { name: 'Facilities', href: '/facilities' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Circulars & Circulars', href: '/notices' },
    { name: 'Downloads', href: '/downloads' },
    { name: 'Careers', href: '/careers' },
    { name: 'Contact', href: '/contact' },
  ];

  const combinedLinks = [
    ...navLinks,
    ...dynamicPages
      .filter((p) => !['about', 'admission', 'careers', 'contact', 'mandatory-disclosure'].includes(p.slug))
      .map((p) => ({
        name: p.title,
        href: `/pages/${p.slug}`,
      })),
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="w-full z-50">
      {/* Top Bar */}
      <div className="bg-primary text-white text-xs py-2 px-4 md:px-8 flex justify-between items-center transition-all duration-300">
        <div className="flex items-center space-x-6">
          <a href="tel:+91-9460060000" className="flex items-center space-x-1 hover:text-accent">
            <Phone size={14} className="text-accent" />
            <span>+91-9460060000</span>
          </a>
          <a href="mailto:info@neweraconvent.com" className="flex items-center space-x-1 hover:text-accent hidden sm:flex">
            <Mail size={14} className="text-accent" />
            <span>info@neweraconvent.com</span>
          </a>
        </div>
        <div className="flex items-center space-x-4">
          <Link href="/mandatory-disclosure" className="hover:text-accent">
            Mandatory Disclosure
          </Link>
          <span className="text-slate-500">|</span>
          {isAdmin ? (
            <Link href="/admin" className="flex items-center space-x-1 text-accent font-semibold hover:underline">
              <User size={14} />
              <span>Admin Dashboard</span>
            </Link>
          ) : (
            <Link href="/login" className="flex items-center space-x-1 hover:text-accent">
              <User size={14} />
              <span>Staff Login</span>
            </Link>
          )}
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`w-full py-4 px-4 md:px-8 flex justify-between items-center transition-all duration-300 ${
          isSticky
            ? 'fixed top-0 bg-white shadow-md border-b border-slate-100 py-3'
            : 'bg-white/95 border-b border-slate-100'
        }`}
      >
        <Link href="/" className="flex items-center space-x-3">
          {/* Logo Shield Icon */}
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold shadow-md shadow-primary/20">
            <GraduationCap className="text-accent" size={24} />
          </div>
          <div>
            <h1 className="text-primary font-bold text-lg md:text-xl tracking-tight leading-none">
              NEW ERA CONVENT
            </h1>
            <p className="text-accent text-xxs font-semibold uppercase tracking-widest leading-none mt-1">
              School, Baran (Raj.)
            </p>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center space-x-6">
          {combinedLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-semibold transition-colors duration-200 py-1 ${
                  isActive
                    ? 'text-primary border-b-2 border-accent'
                    : 'text-slate-600 hover:text-primary'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Utility / Call to action */}
        <div className="hidden lg:flex items-center space-x-4">
          <button
            onClick={() => setShowSearch(!showSearch)}
            className="text-slate-600 hover:text-primary p-2 transition-colors"
            aria-label="Search"
          >
            <Search size={20} />
          </button>
          <Link
            href="/admission"
            className="bg-accent text-white px-5 py-2 rounded-full text-sm font-bold shadow-md hover:bg-accent-hover transition-all shadow-accent/20 hover:scale-105 duration-200"
          >
            Admission 2026
          </Link>
        </div>

        {/* Mobile menu triggers */}
        <div className="flex lg:hidden items-center space-x-4">
          <button
            onClick={() => setShowSearch(!showSearch)}
            className="text-slate-600 p-2"
            aria-label="Search"
          >
            <Search size={20} />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-primary p-2 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* Floating search container */}
      {showSearch && (
        <div className="absolute left-0 w-full bg-slate-50 border-b border-slate-200 shadow-md py-4 px-4 md:px-8 z-40 transition-all duration-300 animate-fade-in-up">
          <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto flex items-center space-x-2">
            <input
              type="text"
              placeholder="Search school programs, facilities, news, notices..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-white border border-slate-300 rounded-md py-2 px-4 text-sm focus:outline-none focus:border-primary text-slate-800"
              autoFocus
            />
            <button
              type="submit"
              className="bg-primary text-white py-2 px-5 rounded-md text-sm font-bold hover:bg-primary-hover transition-colors"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile Drawer (Menu Overlay) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[88px] bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden flex justify-end">
          <div className="w-80 max-w-full bg-white h-full shadow-2xl p-6 overflow-y-auto flex flex-col justify-between">
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-slate-500 font-bold uppercase tracking-wider text-xs">
                  Main Navigation
                </h3>
              </div>
              <div className="flex flex-col space-y-4">
                {combinedLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`text-base font-bold transition-all py-1 ${
                        isActive ? 'text-accent pl-2 border-l-2 border-accent' : 'text-slate-700 hover:text-primary'
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6 mt-6 space-y-4">
              <Link
                href="/admission"
                className="block text-center w-full bg-accent text-white py-3 rounded-md font-bold shadow-md hover:bg-accent-hover transition-colors"
              >
                Admission Open 2026-27
              </Link>
              <div className="text-center text-slate-500 text-xs flex justify-center items-center space-x-2">
                <MapPin size={12} />
                <span>Baran, Rajasthan</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
