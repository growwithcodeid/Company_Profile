import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ScrollProgress from './components/ScrollProgress';
import MeteorCursor from './components/MeteorCursor';
import StarfieldCanvas from './components/StarfieldCanvas';
import HomePage from './pages/HomePage';
import TemplatesPage from './pages/TemplatesPage';

function AppContent() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState('Konsultasi Gratis');

  const openConsultation = (topic = 'Konsultasi Gratis') => {
    setModalTopic(topic);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#EEF5F1] text-[#0F172A] flex flex-col font-sans selection:bg-emerald-600 selection:text-white">
      {/* Top Scroll Reading Progress */}
      <ScrollProgress />

      {/* Animated Moving Starfield & Micro-Meteoroids */}
      <StarfieldCanvas />

      {/* Meteoroid Spark Trail on Mouse Move */}
      <MeteorCursor />

      {/* CodeStory-Style Sticky Header */}
      <Navbar onOpenConsultation={() => openConsultation('Konsultasi Gratis')} />

      {/* Main Content Area */}
      <main className="flex-grow relative z-10">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onOpenConsultation={openConsultation}
                onSelectService={openConsultation}
                onSelectPlan={openConsultation}
              />
            }
          />
          <Route
            path="/templates"
            element={<TemplatesPage onSelectTemplate={openConsultation} />}
          />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />

      {/* CodeStory-Style Floating WhatsApp on Bottom Left */}
      <FloatingWhatsApp />

      {/* Quick Consultation Modal */}
      <ConsultationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultTopic={modalTopic}
      />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
