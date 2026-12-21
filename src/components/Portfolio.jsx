import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SectionDecor from './SectionDecor';
import WebsiteThumbnail from './WebsiteThumbnail';
import { Sparkles, ExternalLink, ArrowRight } from 'lucide-react';

export default function Portfolio({ onOpenConsultation }) {
  const [filter, setFilter] = useState('Semua');

  const categories = ['Semua', 'Landing Page / UMKM', 'Company Profile', 'Rental Mobil', 'Catering', 'AC & Service AC'];

  const projects = [
    {
      id: 'aurelia-executive',
      title: 'Aurelia Executive',
      category: 'Landing Page / UMKM',
      niche: 'Rental Mobil',
      tags: ['React', 'Tailwind', 'Luxury Rental'],
      description: 'Layanan rental mobil mewah dan chauffeur eksekutif premium dengan armada VIP untuk bisnis, bandara, dan pernikahan.',
      demoUrl: 'https://aurelia-executive.vercel.app/',
      color: '#0F172A',
      badge: 'Rental Mobil',
    },
    {
      id: 'veloprime-rental',
      title: 'VeloPrime Rental',
      category: 'Landing Page / UMKM',
      niche: 'Rental Mobil',
      tags: ['React', 'Tailwind', 'WhatsApp Booking'],
      description: 'Layanan rental mobil modern dengan pilihan City Car, MPV, SUV, hingga Electric Vehicle dan booking mudah via WhatsApp.',
      demoUrl: 'https://rentalveloprime.vercel.app/',
      color: '#059669',
      badge: 'Rental Mobil',
    },
    {
      id: 'aurelia-culinary',
      title: 'Aurelia Culinary',
      category: 'Landing Page / UMKM',
      niche: 'Catering',
      tags: ['React', 'Tailwind', 'Luxury Catering'],
      description: 'Layanan catering premium untuk pernikahan, acara korporat, gala dinner, dan private dining dengan presentasi elegan.',
      demoUrl: 'https://cateringaureliaculinery.vercel.app/',
      color: '#B45309',
      badge: 'Catering',
    },
    {
      id: 'rasakini-catering',
      title: 'RasaKini Catering',
      category: 'Landing Page / UMKM',
      niche: 'Catering',
      tags: ['React', 'Tailwind', 'WhatsApp Order'],
      description: 'Layanan catering modern dengan hidangan segar untuk nasi box, prasmanan, wedding, serta corporate catering.',
      demoUrl: 'https://cateringrasakini.vercel.app/',
      color: '#10B981',
      badge: 'Catering',
    },
    {
      id: 'sajirasa-catering',
      title: 'Saji Rasa Catering',
      category: 'Landing Page / UMKM',
      niche: 'Catering',
      tags: ['React', 'Tailwind', 'Menu Katalog'],
      description: 'Layanan catering profesional untuk harian, prasmanan, nasi box, pernikahan, dan acara keluarga dengan rasa otentik.',
      demoUrl: 'https://catering-saji-rasa.vercel.app/',
      color: '#EA580C',
      badge: 'Catering',
    },
    {
      id: 'aerocool-hvac',
      title: 'AeroCool HVAC Solutions',
      category: 'Landing Page / UMKM',
      niche: 'AC & Service AC',
      tags: ['React', 'Tailwind', 'Booking Service'],
      description: 'Solusi lengkap pemasangan, perawatan, cuci AC, dan perbaikan AC rumah maupun komersial dengan booking mudah via WhatsApp.',
      demoUrl: 'https://aero-cool-nine.vercel.app/',
      color: '#0284C7',
      badge: 'AC & Service AC',
    },
    {
      id: 'nexora-corporate',
      title: 'Nexora Corporate Group',
      category: 'Company Profile',
      niche: 'Company Profile',
      tags: ['React', 'Tailwind', 'Corporate UI'],
      description: 'Website company profile mewah untuk grup korporasi multi-sektor yang menghadirkan solusi bisnis, rekayasa, dan teknologi.',
      demoUrl: 'https://company-profile-nexora-lyart.vercel.app/',
      color: '#0F172A',
      badge: 'Company Profile',
    },
    {
      id: 'teknova-corporate',
      title: 'Teknova Digital Solutions',
      category: 'Company Profile',
      niche: 'Company Profile',
      tags: ['React', 'Tailwind', 'Tech Corporate'],
      description: 'Company profile modern untuk perusahaan teknologi dengan layanan software development, AI, cloud computing, dan cybersecurity.',
      demoUrl: 'https://company-profile-teknova.vercel.app/',
      color: '#0EA5E9',
      badge: 'Company Profile',
    },
  ];

  const filteredProjects =
    filter === 'Semua'
      ? projects
      : projects.filter((p) => p.category === filter || p.niche === filter);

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
              {/* Card Header / Live Website Header Thumbnail */}
              <div>
                <WebsiteThumbnail
                  url={item.demoUrl}
                  title={item.title}
                  accentColor={item.color}
                  className="text-white h-48 flex flex-col justify-end"
                >
                  <div className="relative z-10 p-5 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent flex items-end justify-between gap-2">
                    <div>
                      <span className="inline-block text-[10px] font-bold tracking-wider uppercase bg-black/50 backdrop-blur-xs px-2.5 py-0.5 rounded-full mb-1.5">
                        {item.category}
                      </span>
                      <h3 className="text-lg font-bold font-display text-white drop-shadow-xs leading-tight">
                        {item.title}
                      </h3>
                    </div>
                    <span className="text-[10px] font-bold bg-white/20 backdrop-blur-xs text-emerald-200 px-2.5 py-0.5 rounded-full shrink-0">
                      {item.badge}
                    </span>
                  </div>
                </WebsiteThumbnail>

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
