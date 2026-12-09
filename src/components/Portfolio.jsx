import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SectionDecor from './SectionDecor';
import { Sparkles, ExternalLink, ArrowRight } from 'lucide-react';

export default function Portfolio({ onOpenConsultation }) {
  const [filter, setFilter] = useState('Semua');

  const categories = ['Semua', 'UMKM', 'Company Profile', 'Landing Page', 'Sekolah', 'Startup'];

  const projects = [
    {
      id: 'codestory-studio',
      title: 'CodeStory Studio',
      category: 'Landing Page',
      tags: ['Astro', 'Tailwind', 'Framer'],
      description: 'Landing page modern berkecepatan tinggi untuk agensi digital & software house dengan tampilan memikat.',
      demoUrl: 'https://www.codestory.web.id/',
      color: '#059669',
      badge: 'Live Demo',
    },
    {
      id: 'nimbus-cloud',
      title: 'Nimbus Cloud',
      category: 'Startup',
      tags: ['Next.js', 'Tailwind', 'TypeScript'],
      description: 'SaaS marketing site untuk penyedia cloud infrastructure dengan visual 3D dan kalkulator estimasi biaya.',
      demoUrl: 'https://www.codestory.web.id/',
      color: '#10B981',
      badge: 'High Conversion',
    },
    {
      id: 'kopi-kenari',
      title: 'Kopi Kenari',
      category: 'UMKM',
      tags: ['React', 'Sanity CMS', 'WhatsApp'],
      description: 'Website coffee shop & artisan roastery dengan katalog biji kopi premium dan pesanan langsung via WhatsApp.',
      demoUrl: 'https://www.codestory.web.id/',
      color: '#047857',
      badge: 'UMKM Go-Digital',
    },
    {
      id: 'sma-cendekia',
      title: 'SMA Cendekia',
      category: 'Sekolah',
      tags: ['Next.js', 'PostgreSQL', 'Tailwind'],
      description: 'Portal resmi institusi pendidikan dengan sistem PPDB online, direktori guru, dan majalah digital sekolah.',
      demoUrl: 'https://www.codestory.web.id/',
      color: '#0D9488',
      badge: 'Edukasi',
    },
    {
      id: 'vortex-fintech',
      title: 'Vortex Fintech',
      category: 'Startup',
      tags: ['Next.js', 'Stripe Ready', 'Tailwind'],
      description: 'Aplikasi dashboard keuangan terdesentralisasi dengan grafik statistik real-time dan enkripsi tingkat tinggi.',
      demoUrl: 'https://www.codestory.web.id/',
      color: '#059669',
      badge: 'Fintech Suite',
    },
    {
      id: 'lumen-notaris',
      title: 'Lumen Notaris & Legal',
      category: 'Company Profile',
      tags: ['React', 'Headless CMS', 'Tailwind'],
      description: 'Company profile firma hukum dan kantor notaris bereputasi tinggi dengan sistem booking janji temu konsultasi.',
      demoUrl: 'https://www.codestory.web.id/',
      color: '#0F766E',
      badge: 'Corporate',
    },
  ];

  const filteredProjects = (
    filter === 'Semua'
      ? projects
      : projects.filter((p) => p.category === filter)
  ).slice(0, 3);

  return (
    <section id="portfolio" className="py-12 lg:py-16 bg-transparent relative">
      <SectionDecor variant="left" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-hairline text-emerald-800 text-xs font-semibold uppercase tracking-wider shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>PORTFOLIO TERBARU</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight font-display">
            Karya terbaru kami
          </h2>

          <p className="text-base sm:text-lg text-[#0F172A]/70 leading-relaxed font-normal">
            Setiap proyek dibangun dengan perhatian maksimal terhadap detail, estetika desain, dan performa loading.
          </p>

          {/* Category Filter Pills */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  filter === cat
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-white/80 text-[#0F172A]/70 hover:bg-white border border-hairline'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredProjects.map((item) => (
            <div
              key={item.id}
              className="soft-card rounded-3xl overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 text-left group"
            >
              {/* Card Header / Visual Preview Thumbnail */}
              <div>
                <div 
                  className="p-6 text-white h-48 relative overflow-hidden flex flex-col justify-between"
                  style={{
                    background: `linear-gradient(135deg, ${item.color} 0%, #0F172A 100%)`,
                  }}
                >
                  <div className="flex items-center justify-between z-10">
                    <span className="text-[10px] font-bold tracking-wider uppercase bg-black/40 backdrop-blur-xs px-2.5 py-0.5 rounded-full">
                      {item.category}
                    </span>
                    <span className="text-[10px] font-bold bg-white/20 text-emerald-200 px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  </div>

                  <div className="z-10">
                    <h3 className="text-xl font-bold font-display text-white drop-shadow-xs">
                      {item.title}
                    </h3>
                    <p className="text-xs text-white/80 line-clamp-1 mt-0.5">
                      {item.tags.join(' • ')}
                    </p>
                  </div>

                  {/* Decorative glowing orb */}
                  <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-white/10 blur-xl pointer-events-none" />
                </div>

                {/* Card Description */}
                <div className="p-6 space-y-4">
                  <p className="text-xs sm:text-sm text-[#0F172A]/70 leading-relaxed min-h-[44px]">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-semibold bg-white text-[#0F172A]/70 px-2.5 py-1 rounded-lg border border-hairline"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="p-6 pt-0 border-t border-emerald-950/5 mt-2 flex items-center gap-2">
                <a
                  href={item.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-3 rounded-xl bg-white hover:bg-emerald-50 text-emerald-700 border border-hairline hover:border-emerald-500 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                >
                  <span>Lihat Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={() => onOpenConsultation(`Kebutuhan Website Seperti ${item.title}`)}
                  className="py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-all flex items-center justify-center gap-1 cursor-pointer active:scale-95"
                >
                  <span>Pesan</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Templates Callout */}
        <div className="mt-10 text-center">
          <Link
            to="/templates"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-800 bg-white/90 border border-hairline px-6 py-3 rounded-full shadow-2xs hover:shadow-sm transition-all"
          >
            <span>Lihat Seluruh Katalog Template Siap Pakai</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}
