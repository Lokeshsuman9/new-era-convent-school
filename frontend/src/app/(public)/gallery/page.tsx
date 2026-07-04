'use client';

import React, { useState, useEffect } from 'react';
import { Image as ImageIcon, Video, HelpCircle, Eye } from 'lucide-react';
import { getMediaUrl } from '@/services/api';

const MOCK_GALLERY = [
  {
    id: '1',
    title: 'Annual Day Celebrations 2026',
    category: 'Celebrations',
    type: 'IMAGE',
    imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '2',
    title: 'Annual Sports Meet 2026',
    category: 'Sports',
    type: 'IMAGE',
    imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '3',
    title: 'Smart IT Computer Class Session',
    category: 'Academics',
    type: 'IMAGE',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '4',
    title: 'School Lab Experiments',
    category: 'Academics',
    type: 'IMAGE',
    imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=400',
  }
];

export default function GalleryPage() {
  const [items, setItems] = useState<any[]>([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/cms/gallery');
        const data = await res.json();
        if (data.status === 'success' && data.data.length > 0) {
          setItems(data.data);
        } else {
          setItems(MOCK_GALLERY);
        }
      } catch (err) {
        setItems(MOCK_GALLERY);
      }
    };
    fetchGallery();
  }, []);

  const categories = ['All', 'Academics', 'Sports', 'Celebrations', 'Events'];

  const filteredItems = activeFilter === 'All'
    ? items
    : items.filter(item => item.category.toLowerCase() === activeFilter.toLowerCase());

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 md:px-8 space-y-16">
      {/* Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-accent text-xs font-bold uppercase tracking-wider">Visual Memories</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-primary tracking-tight">
          Photo Gallery
        </h1>
        <p className="text-slate-500 text-sm">
          Browse through glimpses of academic experiments, sport championships, cultural events, and festivals celebrated at New ERA Convent School.
        </p>
      </div>

      {/* Filters bar */}
      <div className="flex flex-wrap justify-center gap-2 border-b border-slate-100 pb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`py-2 px-5 rounded-full text-xs font-bold transition-all ${
              activeFilter === cat
                ? 'bg-primary text-white shadow-md'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md cursor-pointer relative"
              onClick={() => setSelectedImage(getMediaUrl(item.imageUrl))}
            >
              <div className="h-56 w-full bg-slate-100 relative overflow-hidden">
                <img
                  src={getMediaUrl(item.imageUrl)}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <div className="w-10 h-10 rounded-full bg-white/95 text-primary flex items-center justify-center shadow-md">
                    <Eye size={18} />
                  </div>
                </div>
              </div>
              <div className="p-4">
                <span className="text-accent text-xxs font-bold uppercase tracking-wider block">
                  {item.category}
                </span>
                <h4 className="font-bold text-slate-800 text-xs mt-1 truncate">{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-slate-400 text-xs">
          No media items found under the selected filter.
        </div>
      )}

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white hover:text-accent font-bold text-2xl"
          >
            ×
          </button>
          <div className="max-w-4xl max-h-[85vh] overflow-hidden rounded-xl bg-white shadow-2xl relative">
            <img
              src={selectedImage}
              alt="Preview"
              className="w-full h-auto max-h-[80vh] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
