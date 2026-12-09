import React from 'react';
import Hero from '../components/Hero';
import TechStack from '../components/TechStack';
import About from '../components/About';
import Services from '../components/Services';
import Pricing from '../components/Pricing';
import Portfolio from '../components/Portfolio';
import Workflow from '../components/Workflow';
import StatsAndReviews from '../components/StatsAndReviews';
import FAQ from '../components/FAQ';
import SpaceBackdrop from '../components/SpaceBackdrop';

export default function HomePage({ onOpenConsultation, onSelectService, onSelectPlan }) {
  return (
    <>
      {/* 1. Hero Section (#home) */}
      <Hero onStartProject={() => onOpenConsultation('Mulai Proyek Baru')} />

      {/* Continuous Seamless Cosmic Canvas for All Body Sections */}
      <div className="relative bg-transparent overflow-x-clip">
        {/* Continuous Starfield + Subtle Dot-Grid Texture Across All Sections */}
        <div
          className="pointer-events-none absolute inset-0 starfield-pattern opacity-80"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 dot-pattern opacity-30"
          aria-hidden="true"
        />

        {/* Rockets, Orbiting Satellite & Glowing Meteors */}
        <SpaceBackdrop />

        {/* 2. Teknologi yang Kami Gunakan */}
        <TechStack />

        {/* 3. Alasan Klien Tetap Memilih Grow With Code (#tentang) */}
        <About onOpenConsultation={onOpenConsultation} />

        {/* 4. Solusi Website untuk Setiap Kebutuhan (#layanan) */}
        <Services onSelectService={onSelectService} />

        {/* 5. Paket Harga (#harga) */}
        <Pricing onSelectPlan={onSelectPlan} />

        {/* 6. Karya Terbaru Kami (#portfolio) */}
        <Portfolio onOpenConsultation={onOpenConsultation} />

        {/* 7. Alur Kerja yang Transparan */}
        <Workflow />

        {/* 8. Angka yang Berbicara & Testimonial */}
        <StatsAndReviews />

        {/* 9. FAQ Section (#faq) */}
        <FAQ />
      </div>
    </>
  );
}
