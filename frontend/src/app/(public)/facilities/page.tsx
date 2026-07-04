import { ShieldCheck, BookOpen, GraduationCap, Video, Users, Coffee } from 'lucide-react';
import { getMediaUrl } from '@/services/api';

const MOCK_FACILITIES = [
  {
    id: '1',
    title: 'Computer Laboratory',
    description: 'Modern, air-conditioned lab with 40+ high-speed computers and broad-band internet connection.',
    features: ['1:1 Computer Ratio', 'High Speed Internet', 'Coding & Robotics Setup', 'Power Backup'],
    imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: '2',
    title: 'Composite Science Laboratory',
    description: 'Fully stocked laboratory with chemical reagents, biological specimens, and physical apparatus for active experiments.',
    features: ['Safety Outfitting', 'Modern Microscope Station', 'Wide range of specimens', 'Interactive charts'],
    imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=600',
  }
];

async function getFacilities() {
  try {
    const res = await fetch('http://localhost:5000/api/cms/facilities', { cache: 'no-store' });
    if (!res.ok) throw new Error();
    const data = await res.json();
    if (data.status === 'success') {
      return (data.data || []).map((f: any) => ({
        ...f,
        features: f.features ? JSON.parse(f.features) : [],
      }));
    }
  } catch (e) {
    // Fail silently
  }
  return MOCK_FACILITIES;
}

export default async function FacilitiesPage() {
  const facilities = await getFacilities();

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 md:px-8 space-y-16">
      {/* Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-accent text-xs font-bold uppercase tracking-wider">Campus Infrastructures</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-primary tracking-tight">
          School Facilities
        </h1>
        <p className="text-slate-500 text-sm">
          Discover the infrastructure supporting New ERA Convent School. We provide modern equipment, sports layouts, smart screens, and labs to build an outstanding learning community.
        </p>
      </div>

      {/* Facilities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {facilities.map((fac: any) => (
          <div key={fac.id} className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="h-60 w-full bg-slate-100 relative">
              <img
                src={getMediaUrl(fac.imageUrl)}
                alt={fac.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 space-y-6">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-primary">{fac.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{fac.description}</p>
              </div>

              {fac.features && fac.features.length > 0 && (
                <div className="space-y-3 border-t border-slate-100 pt-4">
                  <h4 className="font-bold text-slate-800 text-xs">Highlights:</h4>
                  <ul className="grid grid-cols-2 gap-2">
                    {fac.features.map((feat: string, idx: number) => (
                      <li key={idx} className="flex items-center space-x-2 text-xxs text-slate-600 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
