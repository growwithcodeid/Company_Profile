import React, { useState, useEffect } from 'react';
import { 
  X, 
  Monitor, 
  Tablet, 
  Smartphone, 
  Check, 
  Zap, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck,
  ExternalLink,
  Globe
} from 'lucide-react';

export default function TemplatePreviewModal({ template, isOpen, onClose, onSelectTemplate }) {
  const [device, setDevice] = useState('desktop'); // desktop | tablet | mobile

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !template) return null;

  const hasRealUrl = template.demoUrl && template.demoUrl !== '#' && template.demoUrl.startsWith('http');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-6xl h-[92vh] bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl flex flex-col overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Control Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-slate-950 border-b border-slate-800 shrink-0">
          
          {/* Template Info & Status */}
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
            
            <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-slate-800">
              <span className="text-xs font-bold text-white tracking-wide">{template.title}</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-medium">
                {template.category}
              </span>
            </div>
          </div>

          {/* Viewport Device Switcher */}
          <div className="flex items-center bg-slate-900 rounded-xl p-1 border border-slate-800">
            <button
              onClick={() => setDevice('desktop')}
              className={`p-1.5 sm:px-3 sm:py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                device === 'desktop'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Desktop View"
            >
              <Monitor className="w-4 h-4" />
              <span className="hidden md:inline">Desktop</span>
            </button>

            <button
              onClick={() => setDevice('tablet')}
              className={`p-1.5 sm:px-3 sm:py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                device === 'tablet'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Tablet View (768px)"
            >
              <Tablet className="w-4 h-4" />
              <span className="hidden md:inline">Tablet</span>
            </button>

            <button
              onClick={() => setDevice('mobile')}
              className={`p-1.5 sm:px-3 sm:py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                device === 'mobile'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Mobile View (380px)"
            >
              <Smartphone className="w-4 h-4" />
              <span className="hidden md:inline">Mobile</span>
            </button>
          </div>

          {/* Action & Close Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {hasRealUrl && (
              <a
                href={template.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700 transition-colors"
                title="Buka website asli di tab baru"
              >
                <span>Buka di Tab Baru</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            <button
              onClick={() => {
                onClose();
                onSelectTemplate(template.title);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-500 to-emerald-600 text-white hover:from-emerald-600 hover:to-emerald-700 shadow-sm transition-all cursor-pointer"
            >
              <span>Gunakan Template</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
              aria-label="Tutup Preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Browser Mockup URL Address Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-2 bg-slate-900 border-b border-slate-800 text-xs text-slate-400 font-mono shrink-0">
          <div className="flex items-center gap-2 truncate">
            <Globe className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate text-slate-200">
              {hasRealUrl ? template.demoUrl : `https://demo.growwithcode.com/templates/${template.id}`}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {hasRealUrl && (
              <a
                href={template.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-emerald-400 hover:underline flex items-center gap-1 font-sans font-medium"
              >
                <span>Buka Link Asli</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
            <span className="text-[11px] text-emerald-400 font-sans hidden md:inline-block">
              ⚡ PageSpeed {template.speed}
            </span>
          </div>
        </div>

        {/* Viewport Simulation Frame Area */}
        <div className="flex-1 overflow-y-auto bg-slate-950/70 p-3 sm:p-6 flex flex-col items-center justify-start">
          
          {/* If Real URL exists, load live iframe or fallback message */}
          {hasRealUrl ? (
            <div className="w-full flex flex-col items-center">
              
              {/* Notification Banner */}
              <div className="mb-3 max-w-5xl w-full flex flex-col sm:flex-row items-center justify-between gap-2 px-4 py-2 bg-slate-900/90 border border-slate-800 rounded-xl text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>
                    Menampilkan live website: <strong className="text-white">{template.demoUrl}</strong>
                  </span>
                </div>
                <a
                  href={template.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1 shrink-0"
                >
                  <span>Buka Layar Penuh (Tab Baru)</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Responsive Container for the Live Iframe */}
              <div
                className={`transition-all duration-300 bg-white rounded-2xl shadow-2xl overflow-hidden border-2 border-slate-700/80 ${
                  device === 'desktop'
                    ? 'w-full max-w-5xl h-[70vh]'
                    : device === 'tablet'
                    ? 'w-[768px] max-w-full h-[70vh]'
                    : 'w-[380px] max-w-full h-[70vh]'
                }`}
              >
                <iframe
                  src={template.demoUrl}
                  title={template.title}
                  className="w-full h-full border-0 bg-white"
                  sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                />
              </div>

            </div>
          ) : (
            /* Built-in Mockup Preview */
            <div
              className={`transition-all duration-300 bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-700 text-slate-800 ${
                device === 'desktop'
                  ? 'w-full max-w-5xl'
                  : device === 'tablet'
                  ? 'w-[768px] max-w-full'
                  : 'w-[380px] max-w-full'
              }`}
            >
              <div className="p-6 sm:p-10 space-y-8 bg-gradient-to-b from-slate-50 to-white">
                
                {/* Simulated Template Nav */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-xs"
                      style={{ backgroundColor: template.accentColor }}
                    >
                      {template.title.charAt(0)}
                    </div>
                    <span className="font-extrabold text-sm sm:text-base text-slate-900 tracking-tight">
                      {template.title}
                    </span>
                  </div>
                  <div className="hidden sm:flex items-center gap-4 text-xs font-medium text-slate-600">
                    <span>Beranda</span>
                    <span>Fitur</span>
                    <span>Produk/Layanan</span>
                    <span>Portofolio</span>
                    <span 
                      className="px-3 py-1 rounded-full text-white font-semibold text-[11px]"
                      style={{ backgroundColor: template.accentColor }}
                    >
                      Hubungi Kami
                    </span>
                  </div>
                </div>

                {/* Simulated Hero Section */}
                <div className="text-center max-w-2xl mx-auto space-y-4 py-4 sm:py-8">
                  <div 
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
                    style={{ backgroundColor: `${template.accentColor}18`, color: template.accentColor }}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Template Resmi Grow With Code: {template.previewBadge}</span>
                  </div>

                  <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                    Tingkatkan Kredibilitas Usaha Anda dengan Desain Modern
                  </h1>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-lg mx-auto">
                    {template.summaryText}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <button
                      onClick={() => {
                        onClose();
                        onSelectTemplate(template.title);
                      }}
                      className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white shadow-md hover:opacity-95 transition-all cursor-pointer"
                      style={{ backgroundColor: template.accentColor }}
                    >
                      Pesan Template Ini
                    </button>
                    <div className="text-xs text-slate-500 font-medium px-4 py-2 bg-slate-100 rounded-xl">
                      Cocok: {template.idealFor.split(',')[0]}
                    </div>
                  </div>
                </div>

                {/* Simulated Grid Cards Showcase */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                  {template.features.slice(0, 3).map((feat, i) => (
                    <div key={i} className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs space-y-2 text-left">
                      <div 
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-white"
                        style={{ backgroundColor: template.accentColor }}
                      >
                        <Check className="w-4 h-4" />
                      </div>
                      <h4 className="text-xs font-bold text-slate-900">{feat}</h4>
                      <p className="text-[11px] text-slate-500">
                        Dirancang dengan standar UI modern, responsif, dan mudah disesuaikan.
                      </p>
                    </div>
                  ))}
                </div>

                {/* Simulated Metric Banner */}
                <div className="p-4 rounded-xl bg-slate-900 text-white flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Zap className="w-5 h-5 text-amber-400" />
                    <div className="text-left">
                      <p className="text-xs font-bold">Skor Kecepatan Google PageSpeed: {template.speed}</p>
                      <p className="text-[10px] text-slate-400">Loading instan di bawah 2 detik pada jaringan 4G/5G</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Garansi Bebas Bug</span>
                  </div>
                </div>

              </div>
            </div>
          )}
        </div>

        {/* Bottom Drawer Bar with Actions */}
        <div className="p-4 sm:p-5 bg-slate-950 border-t border-slate-800 shrink-0 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
            <span className="font-semibold text-slate-200">Teknologi:</span>
            {template.tech.map((t, idx) => (
              <span key={idx} className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[11px]">
                {t}
              </span>
            ))}
            <span className="text-slate-600">•</span>
            <span className="text-emerald-400 font-medium">{template.pages}</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a
              href={`https://wa.me/6281234567890?text=Halo%20Grow%20With%20Code,%20saya%20tertarik%20dengan%20template%20"${encodeURIComponent(template.title)}"%20dan%20ingin%20tanya%20detailnya.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none text-center px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
            >
              Tanya via WhatsApp
            </a>

            <button
              onClick={() => {
                onClose();
                onSelectTemplate(template.title);
              }}
              className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Gunakan Template Ini</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
