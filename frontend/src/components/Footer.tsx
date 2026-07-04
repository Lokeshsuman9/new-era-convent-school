'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Phone,
  Mail,
  MapPin,
  GraduationCap,
  Clock,
  ExternalLink,
} from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [dynamicPages, setDynamicPages] = useState<any[]>([]);

  useEffect(() => {
    const fetchPages = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/cms/pages');
        const data = await res.json();
        if (data.status === 'success') {
          setDynamicPages(data.data.filter((p: any) => p.showInFooter));
        }
      } catch (e) {
        // Fail silently
      }
    };
    fetchPages();
  }, []);

  return (
    <footer className="bg-dark text-slate-300">
      {/* Top Footer Section */}
      <div className="max-w-7xl mx-auto py-16 px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* About Column */}
        <div className="space-y-6">
          <div className="flex items-center space-x-3 text-white">
            <div className="w-9 h-9 rounded-full bg-accent flex items-center justify-center font-bold">
              <GraduationCap className="text-white" size={20} />
            </div>
            <div>
              <h2 className="font-bold text-lg leading-none tracking-tight">NEW ERA CONVENT</h2>
              <span className="text-accent text-xxs font-bold uppercase tracking-wider">School, Baran</span>
            </div>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            New ERA Convent School, Baran is a premier educational institution committed to fostering academic excellence, high moral character, and overall student growth in Rajasthan.
          </p>
          <div className="flex items-center space-x-4">
            <a
              href="https://www.facebook.com/people/New-ERA-Convent-Schoolbaran/100064153987538/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-200 text-slate-300"
              aria-label="Facebook"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
              </svg>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors duration-200 text-slate-300"
              aria-label="YouTube"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.507a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.507 9.388.507 9.388.507s7.518 0 9.388-.507a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h3 className="text-white font-bold text-base mb-6 border-l-2 border-accent pl-3">
            Quick Links
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/about" className="hover:text-accent transition-colors duration-150">
                About Our School
              </Link>
            </li>
            <li>
              <Link href="/academics" className="hover:text-accent transition-colors duration-150">
                Academics & Classes
              </Link>
            </li>
            <li>
              <Link href="/facilities" className="hover:text-accent transition-colors duration-150">
                Campus Infrastructure
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-accent transition-colors duration-150">
                Photo & Video Gallery
              </Link>
            </li>
            <li>
              <Link href="/notices" className="hover:text-accent transition-colors duration-150">
                Notice Board & Circulars
              </Link>
            </li>
            <li>
              <Link href="/careers" className="hover:text-accent transition-colors duration-150">
                Work With Us (Careers)
              </Link>
            </li>
            {dynamicPages
              .filter((p) => !['about', 'admission', 'careers', 'contact', 'mandatory-disclosure'].includes(p.slug))
              .map((p) => (
                <li key={p.id}>
                  <Link href={`/pages/${p.slug}`} className="hover:text-accent transition-colors duration-150">
                    {p.title}
                  </Link>
                </li>
              ))}
          </ul>
        </div>

        {/* Admissions & Info Column */}
        <div>
          <h3 className="text-white font-bold text-base mb-6 border-l-2 border-accent pl-3">
            Admissions
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/admission" className="hover:text-accent transition-colors duration-150">
                Admission Process
              </Link>
            </li>
            <li>
              <Link href="/admission#eligibility" className="hover:text-accent transition-colors duration-150">
                Eligibility Criteria
              </Link>
            </li>
            <li>
              <Link href="/downloads" className="hover:text-accent transition-colors duration-150">
                Fee Structure Booklet
              </Link>
            </li>
            <li>
              <Link href="/downloads" className="hover:text-accent transition-colors duration-150">
                Download Prospectus
              </Link>
            </li>
            <li>
              <Link href="/mandatory-disclosure" className="hover:text-accent transition-colors duration-150">
                Mandatory Statutory Disclosure
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact details Column */}
        <div>
          <h3 className="text-white font-bold text-base mb-6 border-l-2 border-accent pl-3">
            Contact School
          </h3>
          <ul className="space-y-4 text-sm text-slate-400">
            <li className="flex items-start space-x-3">
              <MapPin size={18} className="text-accent shrink-0 mt-0.5" />
              <span>New ERA Convent School, Baran, Rajasthan - 325205</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={18} className="text-accent shrink-0" />
              <a href="tel:+91-9460060000" className="hover:text-accent">
                +91-9460060000
              </a>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={18} className="text-accent shrink-0" />
              <a href="mailto:info@neweraconvent.com" className="hover:text-accent">
                info@neweraconvent.com
              </a>
            </li>
            <li className="flex items-start space-x-3">
              <Clock size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-slate-300">Office Hours</p>
                <p className="text-xs">Mon - Sat: 8:00 AM - 2:00 PM</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Embedded Google Maps link banner */}
      <div className="border-t border-slate-800 bg-slate-950/40">
        <div className="max-w-7xl mx-auto py-4 px-4 md:px-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500">
          <div className="flex items-center space-x-2 mb-2 sm:mb-0">
            <MapPin size={12} className="text-accent" />
            <span>Looking for directions?</span>
            <a
              href="https://maps.google.com/?q=New+ERA+Convent+School+Baran+Rajasthan"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline flex items-center space-x-0.5"
            >
              <span>Find us on Google Maps</span>
              <ExternalLink size={10} />
            </a>
          </div>
          <div>School Code: 10452 | CBSE Affiliation Number (Placeholder)</div>
        </div>
      </div>

      {/* Bottom Legal / Copyright Section */}
      <div className="border-t border-slate-800 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p>{currentYear} New ERA Convent School, Baran. Built with academic pride.</p>
          <div className="flex space-x-6">
            <Link href="/privacy-policy" className="hover:text-accent">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/terms-and-conditions" className="hover:text-accent">
              Terms & Conditions
            </Link>
            <span>•</span>
            <Link href="/sitemap" className="hover:text-accent">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
