'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Newspaper,
  Calendar,
  Bell,
  Download,
  Mail,
  Image as ImageIcon,
  Settings,
  LogOut,
  Menu,
  X,
  User,
  GraduationCap,
  Sparkles,
  BookOpen,
} from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState('Admin');
  const [role, setRole] = useState('ADMIN');

  useEffect(() => {
    // Check if token exists on client-side
    const token = localStorage.getItem('token');
    const storedUsername = localStorage.getItem('username');
    const storedRole = localStorage.getItem('role');

    if (!token) {
      router.push('/login');
    } else {
      if (storedUsername) setUsername(storedUsername);
      if (storedRole) setRole(storedRole);
      setLoading(false);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.clear();
    router.push('/login');
  };

  const navItems = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Homepage Sections', href: '/admin/homepage', icon: Sparkles },
    { name: 'Manage Pages', href: '/admin/pages', icon: BookOpen },
    { name: 'Faculty Profiles', href: '/admin/faculty', icon: GraduationCap },
    { name: 'Campus Facilities', href: '/admin/facilities', icon: BookOpen },
    { name: 'Manage News', href: '/admin/news', icon: Newspaper },
    { name: 'Manage Events', href: '/admin/events', icon: Calendar },
    { name: 'Notice Board', href: '/admin/notices', icon: Bell },
    { name: 'Downloads Manager', href: '/admin/downloads', icon: Download },
    { name: 'View Enquiries', href: '/admin/enquiries', icon: Mail },
    { name: 'Gallery Items', href: '/admin/gallery', icon: ImageIcon },
    { name: 'Website Settings', href: '/admin/settings', icon: Settings },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white space-y-3 flex-col">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xs font-semibold tracking-wider text-slate-400">Verifying Admin Session...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar for Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-slate-900 text-slate-400 shrink-0 border-r border-slate-800">
        <div className="p-6 bg-slate-950 flex items-center space-x-3 text-white border-b border-slate-800/60">
          <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center font-bold">
            <GraduationCap className="text-white" size={18} />
          </div>
          <div>
            <h2 className="font-bold text-sm leading-none tracking-tight">CMS DASHBOARD</h2>
            <span className="text-accent text-xxs font-bold uppercase tracking-wider">New Era School</span>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center space-x-3 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-accent text-white shadow-md'
                    : 'hover:bg-slate-800/50 hover:text-white'
                }`}
              >
                <item.icon size={18} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 bg-slate-950/40 flex justify-between items-center text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-white text-xxs font-extrabold uppercase">
              {username.charAt(0)}
            </div>
            <div>
              <p className="font-bold text-slate-300 leading-none">{username}</p>
              <span className="text-slate-500 text-xxs leading-none">{role}</span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="text-slate-500 hover:text-accent p-1.5 rounded-full hover:bg-slate-800"
            title="Logout"
          >
            <LogOut size={16} />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200/80 py-4 px-6 flex justify-between items-center shadow-sm z-30">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-slate-600 focus:outline-none"
            >
              <Menu size={22} />
            </button>
            <h1 className="font-extrabold text-slate-800 text-lg md:text-xl tracking-tight uppercase">
              {navItems.find((n) => n.href === pathname)?.name || 'Admin Panel'}
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            <Link
              href="/"
              target="_blank"
              className="text-primary border border-primary/20 hover:bg-primary/5 py-1.5 px-4 rounded-full text-xs font-bold transition-all"
            >
              Visit Public Website
            </Link>
            <button
              onClick={handleLogout}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 p-2 rounded-full hidden sm:flex"
              title="Logout"
            >
              <LogOut size={16} />
            </button>
          </div>
        </header>

        {/* Dynamic page contents wrapper */}
        <main className="flex-grow p-6 md:p-8 overflow-y-auto max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Drawer (Sidebar Overlay) */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 lg:hidden flex">
          <div className="w-64 bg-slate-900 text-slate-400 h-full p-6 flex flex-col justify-between shadow-2xl relative animate-fade-in-up">
            <button
              onClick={() => setSidebarOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X size={20} />
            </button>

            <div className="space-y-8 mt-4">
              <div className="flex items-center space-x-3 text-white">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center font-bold">
                  <GraduationCap className="text-white" size={18} />
                </div>
                <div>
                  <h2 className="font-bold text-sm leading-none tracking-tight">CMS PANEL</h2>
                  <span className="text-accent text-xxs font-bold uppercase tracking-wider">New Era School</span>
                </div>
              </div>

              <nav className="space-y-2 flex flex-col">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center space-x-3 py-2 px-4 rounded-lg text-sm font-semibold transition-all ${
                        isActive ? 'bg-accent text-white' : 'hover:bg-slate-800'
                      }`}
                    >
                      <item.icon size={16} />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="border-t border-slate-800 pt-6 flex justify-between items-center text-xs">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-white text-xxs font-extrabold uppercase">
                  {username.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-slate-300 leading-none">{username}</p>
                  <span className="text-slate-500 text-xxs leading-none">{role}</span>
                </div>
              </div>
              <button onClick={handleLogout} className="text-slate-500 hover:text-accent p-1.5">
                <LogOut size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
