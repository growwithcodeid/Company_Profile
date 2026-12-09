import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUp, LayoutTemplate } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', to: '/#home' },
    { name: 'Tentang', to: '/#tentang' },
    { name: 'Layanan', to: '/#layanan' },
    { name: 'Paket Harga', to: '/#harga' },
    { name: 'Portfolio', to: '/#portfolio' },
    { name: 'Katalog Template (Baru)', to: '/templates', highlight: true },
    { name: 'FAQ', to: '/#faq' },
    { name: 'Kontak', to: '/#kontak' },
  ];

  const handleLinkClick = (e, link) => {
    e.preventDefault();
    if (link.to === '/templates') {
      navigate('/templates');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (link.to.startsWith('/#')) {
      navigate('/');
      setTimeout(() => {
        const hash = link.to.replace('/', '');
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="kontak"
      className="border-t border-emerald-900/10 bg-gradient-to-b from-[#EEF5F1] via-[#E8F1EC] to-[#E2EBE5] text-[#0F172A]"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8 py-12 text-left">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Info (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            <Logo />
            <p className="text-xs sm:text-sm text-[#0F172A]/70 max-w-sm leading-relaxed">
              Software house modern yang membangun website premium, cepat, dan SEO friendly untuk UMKM, startup, perusahaan, sekolah, hingga personal branding.
            </p>
            <div className="pt-2 text-xs font-semibold text-emerald-700 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Menerima Proyek Baru Tahun 2026</span>
            </div>
          </div>

          {/* Navigasi (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] font-display">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#0F172A]/70">
              {navLinks.slice(0, 5).map((l) => (
                <li key={l.name}>
                  <a
                    href={l.to}
                    onClick={(e) => handleLinkClick(e, l)}
                    className="hover:text-emerald-700 transition-colors"
                  >
                    {l.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/templates"
                  onClick={(e) => handleLinkClick(e, { to: '/templates' })}
                  className="text-emerald-700 font-semibold hover:underline flex items-center gap-1"
                >
                  <LayoutTemplate className="w-3.5 h-3.5" />
                  <span>Katalog Template Siap Pakai</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Layanan (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] font-display">
              Solusi Kami
            </h4>
            <ul className="space-y-2 text-xs text-[#0F172A]/70">
              <li>Website UMKM</li>
              <li>Website Startup</li>
              <li>Company Profile</li>
              <li>Website Sekolah</li>
              <li>Sistem Kustom ERP</li>
            </ul>
          </div>

          {/* Kontak (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] font-display">
              Kontak Kami
            </h4>
            <ul className="space-y-2.5 text-xs text-[#0F172A]/70">
              <li>
                <a
                  href="mailto:growwithcode.id@gmail.com"
                  className="flex items-center gap-2 hover:text-emerald-700 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>growwithcode.id@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/6285774911229?text=Halo%20Grow%20With%20Code,%20saya%20ingin%20konsultasi%20pembuatan%20website"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-emerald-700 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>+62 857-7491-1229</span>
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Jakarta, Indonesia</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-emerald-950/5 py-6">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#0F172A]/50">
          <div>
            © 2026 Grow With Code. All rights reserved.
          </div>

          <div className="flex items-center gap-5">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 hover:text-emerald-700 transition-colors cursor-pointer"
            >
              <span>Kembali ke Atas</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
