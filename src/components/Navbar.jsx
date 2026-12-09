import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Menu, X, ArrowRight, LayoutTemplate } from 'lucide-react';
import Logo from './Logo';

export default function Navbar({ onOpenConsultation }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', to: '/', hash: '#home' },
    // { name: 'Tentang', to: '/', hash: '#tentang' },
    { name: 'Layanan', to: '/', hash: '#layanan' },
    { name: 'Paket Harga', to: '/', hash: '#harga' },
    { name: 'Portfolio', to: '/', hash: '#portfolio' },
    { name: 'Template', to: '/templates', isSpecial: true },
    // { name: 'FAQ', to: '/', hash: '#faq' },
    { name: 'Kontak', to: '/', hash: '#kontak' },
  ];

  const handleNavClick = (e, link) => {
    e.preventDefault();
    setIsOpen(false);

    if (link.to === '/templates') {
      navigate('/templates');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        if (link.hash) {
          const element = document.querySelector(link.hash);
          if (element) {
            const navOffset = 70;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - navOffset;
            window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
          }
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    } else {
      if (link.hash) {
        const element = document.querySelector(link.hash);
        if (element) {
          const navOffset = 70;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - navOffset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#EEF5F1]/80 backdrop-blur-xl shadow-xs shadow-emerald-950/5'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2"
        >
          <Logo />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isTemplateActive = link.to === '/templates' && location.pathname === '/templates';
            const isHomeActive = link.to === '/' && link.hash === '#home' && location.pathname === '/' && !location.hash;

            return (
              <a
                key={link.name}
                href={link.to + (link.hash || '')}
                onClick={(e) => handleNavClick(e, link)}
                className={`px-3 py-1.5 text-sm font-semibold rounded-lg transition-all duration-200 flex items-center gap-1.5 ${
                  isTemplateActive
                    ? 'text-white bg-emerald-600 shadow-xs'
                    : link.isSpecial
                    ? 'text-emerald-700 bg-emerald-50 hover:bg-emerald-100/70 border border-emerald-200/60'
                    : isHomeActive
                    ? 'text-emerald-600'
                    : 'text-[#0F172A]/85 hover:text-emerald-600 hover:bg-emerald-500/10'
                }`}
              >
                {link.isSpecial && <LayoutTemplate className="w-3.5 h-3.5 text-emerald-600" />}
                <span>{link.name}</span>
                {link.isSpecial && (
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded-full">
                    Katalog
                  </span>
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden lg:block">
          <button
            onClick={() => onOpenConsultation('Konsultasi Gratis')}
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white shadow-[0_8px_20px_-8px_rgba(16,185,129,0.6)] hover:shadow-[0_12px_28px_-8px_rgba(16,185,129,0.7)] hover:bg-emerald-700 transition-all hover:-translate-y-0.5 cursor-pointer active:scale-95"
          >
            <span>Konsultasi Gratis</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-lg text-[#0F172A] hover:bg-[#D5E5DC]/50 focus:outline-none transition-colors"
          aria-label="Menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-[#EEF5F1]/95 backdrop-blur-xl px-5 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.to + (link.hash || '')}
                onClick={(e) => handleNavClick(e, link)}
                className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  location.pathname === link.to && (!link.hash || location.hash === link.hash)
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-[#0F172A] hover:text-emerald-600 hover:bg-white/60'
                }`}
              >
                <div className="flex items-center gap-2">
                  {link.isSpecial && <LayoutTemplate className="w-4 h-4 text-emerald-600" />}
                  <span>{link.name}</span>
                </div>
                {link.isSpecial && (
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                    Koleksi Siap Pakai
                  </span>
                )}
              </a>
            ))}
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenConsultation('Konsultasi Gratis');
              }}
              className="w-full flex items-center justify-center gap-2 rounded-full bg-emerald-600 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(16,185,129,0.6)] active:scale-98 transition-all"
            >
              <span>Konsultasi Gratis</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
