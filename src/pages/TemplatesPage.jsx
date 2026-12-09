import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Sparkles, 
  Eye, 
  ArrowRight, 
  CheckCircle2, 
  Zap, 
  ShieldCheck, 
  Clock, 
  SlidersHorizontal,
  ChevronDown,
  HelpCircle,
  ExternalLink,
  Globe
} from 'lucide-react';
import { TEMPLATES, TEMPLATE_CATEGORIES } from '../data/templatesData';
import TemplatePreviewModal from '../components/TemplatePreviewModal';

export default function TemplatesPage({ onSelectTemplate }) {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewTemplate, setPreviewTemplate] = useState(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  // Filter templates based on category and search
  const filteredTemplates = useMemo(() => {
    return TEMPLATES.filter((tpl) => {
      const matchCategory =
        selectedCategory === 'Semua' || tpl.category === selectedCategory;
      const matchSearch =
        tpl.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tpl.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tpl.idealFor.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tpl.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleOpenPreview = (tpl) => {
    setPreviewTemplate(tpl);
    setIsPreviewOpen(true);
  };

  const faqs = [
    {
      q: 'Bagaimana cara menambahkan atau mengubah link demo website saya?',
      a: 'Sangat mudah! Buka file src/data/templatesData.js di codebase Anda, lalu masukkan link website Anda di properti `demoUrl: "https://website-anda.com/"`. Website akan otomatis menampilkan tombol live demo dan pratinjau responsif.',
    },
    {
      q: 'Apakah template ini bisa dikustomisasi sesuai keinginan saya?',
      a: 'Tentu saja! Setiap template dapat dikustomisasi 100%, mulai dari palet warna brand, logo, font, tata letak konten, penambahan halaman baru, hingga integrasi formulir dan payment gateway.',
    },
    {
      q: 'Berapa lama estimasi waktu pengerjaan jika menggunakan template?',
      a: 'Dengan memilih template siap pakai, proses setup, penyesuaian konten, dan deployment biasanya selesai dalam 2 hingga 5 hari kerja setelah materi konten (teks & gambar) kami terima.',
    },
    {
      q: 'Apakah harga template sudah termasuk Domain dan Hosting?',
      a: 'Ya, seluruh paket template sudah termasuk gratis nama domain (.com atau .id) selama 1 tahun, cloud hosting SSD berkecepatan tinggi, sertifikat SSL HTTPS, dan setup email bisnis resmi.',
    },
    {
      q: 'Bagaimana jika fitur yang saya butuhkan belum ada di dalam template?',
      a: 'Tim developer Grow With Code siap menambahkan fitur tambahan (custom feature) seperti integrasi payment gateway otomatis, WhatsApp chatbot, sistem booking, atau integrasi database khusus sesuai kebutuhan Anda.',
    },
  ];

  return (
    <div className="pt-8 pb-20 bg-[#EEF5F1] min-h-screen text-[#0F172A]">
      
      {/* Hero Header Khusus Halaman Template */}
      <section className="relative overflow-hidden pt-8 pb-14 sm:pb-20 bg-[#EEF5F1] grid-pattern">
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-emerald-200/30 rounded-full blur-3xl pointer-events-none -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-bold tracking-wider uppercase shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>KATALOG TEMPLATE RESMI</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight max-w-4xl mx-auto leading-tight">
            Koleksi Template Website & Aplikasi{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600">
              Siap Pakai
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto font-normal">
            Luncurkan kehadiran digital bisnis Anda dalam hitungan hari. Cukup masukkan link demo website Anda, dan pengunjung dapat mengujinya secara langsung di desktop, tablet, maupun mobile.
          </p>

          {/* Quick Metrics Bar */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-600" />
              <span>PageSpeed Skor 95+</span>
            </div>
            <span className="text-slate-300">•</span>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-600" />
              <span>Go-Live dalam 2 - 5 Hari</span>
            </div>
            <span className="text-slate-300">•</span>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Garansi Bebas Bug & Maintenance</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Search Bar & Category Filter Controls */}
        <div className="space-y-6 mb-10">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari template (contoh: Landing Page, Toko, Clinic, CodeStory)..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all shadow-xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 hover:text-slate-600"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Template Count Info */}
            <div className="text-xs font-medium text-slate-500 flex items-center gap-2 self-center md:self-auto">
              <SlidersHorizontal className="w-4 h-4 text-slate-400" />
              <span>
                Menampilkan <strong className="text-slate-800">{filteredTemplates.length}</strong> dari {TEMPLATES.length} template
              </span>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {TEMPLATE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/30'
                    : 'bg-white text-slate-600 hover:bg-slate-100/80 border border-slate-200/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Template Grid */}
        {filteredTemplates.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 space-y-4 my-8">
            <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-800">
              Template Tidak Ditemukan
            </h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              Maaf, tidak ada template yang sesuai dengan kata kunci pencarian Anda. Coba kata kunci lain atau hubungi kami untuk pembuatan custom.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('Semua');
              }}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {filteredTemplates.map((template) => {
              const hasRealUrl = template.demoUrl && template.demoUrl !== '#' && template.demoUrl.startsWith('http');

              return (
                <div
                  key={template.id}
                  className="group flex flex-col justify-between bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:shadow-emerald-950/5 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden text-left"
                >
                  {/* Top: Mockup Preview Window Box */}
                  <div>
                    <div className="relative bg-slate-900 p-4 border-b border-slate-800 overflow-hidden">
                      {/* Window Controls & Direct Link */}
                      <div className="flex items-center justify-between pb-3">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                        </div>
                        
                        {hasRealUrl ? (
                          <a
                            href={template.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] font-mono text-emerald-400 hover:text-emerald-300 flex items-center gap-1 bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700/80"
                            title="Buka link asli"
                          >
                            <Globe className="w-3 h-3 text-emerald-400" />
                            <span className="max-w-[150px] truncate">{template.demoUrl.replace(/^https?:\/\//, '')}</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        ) : (
                          <span className="text-[10px] font-mono text-slate-400">
                            {template.id}.gwc
                          </span>
                        )}
                      </div>

                      {/* Simulated Screen Thumbnail Header */}
                      <div 
                        className="rounded-xl p-5 text-white flex flex-col justify-between h-36 relative overflow-hidden transition-transform duration-300 group-hover:scale-[1.02]"
                        style={{
                          background: `linear-gradient(135deg, ${template.accentColor} 0%, #0F172A 100%)`,
                        }}
                      >
                        <div className="flex items-center justify-between z-10">
                          <span className="text-[10px] font-bold tracking-wider uppercase bg-black/30 px-2 py-0.5 rounded backdrop-blur-xs">
                            {template.previewBadge}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded shadow-xs ${template.tagColor}`}>
                            {template.tag}
                          </span>
                        </div>

                        <div className="z-10">
                          <h4 className="text-base font-extrabold text-white tracking-tight drop-shadow-xs">
                            {template.title}
                          </h4>
                          <p className="text-[11px] text-white/80 line-clamp-1">
                            {template.pages} • Speed {template.speed}
                          </p>
                        </div>

                        {/* Subtle pattern decoration */}
                        <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-white/10 blur-xl pointer-events-none" />
                      </div>

                      {/* Hover Overlay Buttons to Open Preview / Direct Link */}
                      <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center gap-2 p-4">
                        <button
                          onClick={() => handleOpenPreview(template)}
                          className="w-full max-w-[200px] py-2 px-3 rounded-xl bg-emerald-600 text-white text-xs font-bold shadow-lg hover:bg-emerald-700 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Live Preview (Device)</span>
                        </button>

                        {hasRealUrl && (
                          <a
                            href={template.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full max-w-[200px] py-2 px-3 rounded-xl bg-white text-slate-900 text-xs font-bold shadow-lg hover:bg-emerald-50 hover:text-emerald-700 transition-all flex items-center justify-center gap-1.5"
                          >
                            <span>Buka Situs Demo</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Body Content */}
                    <div className="p-6 space-y-4">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200/60">
                            {template.category}
                          </span>
                          <span className="text-[11px] font-semibold text-slate-400">
                            {template.pages}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                          {template.title}
                        </h3>
                        <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                          {template.description}
                        </p>
                      </div>

                      {/* Ideal For Note */}
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-[11px] text-slate-600">
                        <strong className="text-slate-800">Cocok Untuk:</strong> {template.idealFor}
                      </div>

                      {/* Features Checklist */}
                      <div className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-700">
                        {template.features.slice(0, 3).map((f, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{f}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Badges */}
                      <div className="flex flex-wrap gap-1 pt-1">
                        {template.tech.map((t, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Actions */}
                  <div className="p-6 pt-0 border-t border-slate-100 mt-4 flex items-center gap-2.5">
                    <button
                      onClick={() => handleOpenPreview(template)}
                      className="flex-1 py-2.5 px-3 rounded-xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/50 text-slate-700 hover:text-emerald-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Preview</span>
                    </button>

                    {hasRealUrl ? (
                      <a
                        href={template.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2.5 px-3 rounded-xl border border-emerald-300 text-emerald-700 hover:bg-emerald-50 text-xs font-semibold flex items-center justify-center gap-1 transition-all"
                        title="Buka langsung di tab baru"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : null}

                    <button
                      onClick={() => onSelectTemplate(`Pemesanan Template: ${template.title}`)}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
                    >
                      <span>Gunakan</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Keuntungan Menggunakan Template Section */}
        <div className="mt-20 pt-10">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Mengapa Memilih Template dari Grow With Code?
            </h3>
            <p className="text-sm text-slate-600">
              Bukan sekadar template biasa, kami memberikan jaminan kode profesional dan bantuan setup menyeluruh hingga tayang online.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Clock,
                title: 'Go-Live Cepat (2-5 Hari)',
                desc: 'Hemat waktu berminggu-minggu. Cukup kirim materi, website Anda langsung siap diakses publik.',
              },
              {
                icon: Sparkles,
                title: 'Kustomisasi Penuh',
                desc: 'Warna, logo, gambar, serta copywriting disesuaikan 100% dengan identitas brand usaha Anda.',
              },
              {
                icon: Zap,
                title: 'Google PageSpeed 95+',
                desc: 'Dibangun di atas arsitektur Vite + Tailwind modern untuk pengalaman muat halaman tanpa jeda.',
              },
              {
                icon: ShieldCheck,
                title: 'Domain & Hosting Siap',
                desc: 'Gratis nama domain .com/.id dan server cloud 1 tahun tanpa repot konfigurasi server sendiri.',
              },
            ].map((adv, idx) => {
              const AdvIcon = adv.icon;
              return (
                <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs text-left space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <AdvIcon className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">{adv.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{adv.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Template FAQs */}
        <div className="mt-20 max-w-3xl mx-auto space-y-6">
          <div className="text-center space-y-2 mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase">
              <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Pertanyaan Seputar Template
            </h3>
          </div>

          <div className="space-y-3 text-left">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={i}
                  className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs transition-colors"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left text-sm font-bold text-slate-900 hover:text-emerald-700 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-emerald-600' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Banner: Custom Request Callout */}
        <div className="mt-20 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 p-8 sm:p-12 text-white text-center sm:text-left flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Butuh Desain & Fitur Spesifik?
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Tidak Menemukan Template yang Cocok? Kami Bangun Custom dari Nol
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Konsultasikan alur kerja spesifik, arsitektur sistem, atau tampilan UI/UX impian Anda dengan tim engineering Grow With Code.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full sm:w-auto">
            <button
              onClick={() => onSelectTemplate('Konsultasi Website Custom dari Nol')}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white text-sm font-bold shadow-lg shadow-emerald-500/25 transition-all text-center cursor-pointer"
            >
              Konsultasi Custom Website
            </button>
            <a
              href="https://wa.me/6281234567890?text=Halo%20Grow%20With%20Code,%20saya%20ingin%20konsultasi%20pembuatan%20website%20kustom."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold border border-slate-700 transition-colors text-center"
            >
              Chat WhatsApp
            </a>
          </div>
        </div>

      </section>

      {/* Interactive Live Preview Modal */}
      <TemplatePreviewModal
        template={previewTemplate}
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        onSelectTemplate={onSelectTemplate}
      />
    </div>
  );
}
