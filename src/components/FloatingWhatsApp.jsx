import React from 'react';

// Official Pixel-Perfect WhatsApp SVG Icon
const WhatsAppIcon = ({ className = "w-6 h-6" }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.41a8.17 8.17 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m-3.53 3.4c-.19 0-.52.07-.79.36-.27.29-1.04 1.01-1.04 2.47s1.07 2.87 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.74-.71 1.98-1.4.24-.69.24-1.28.17-1.4-.07-.12-.26-.19-.55-.34-.29-.15-1.74-.86-2.01-.96-.27-.1-.47-.15-.67.15-.2.29-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.48-1.76-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.34.45-.52.15-.17.2-.3.3-.49.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.56-.01z" />
  </svg>
);

export default function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center select-none">
      <a
        href="https://wa.me/6285774911229?text=Halo%20Grow%20With%20Code,%20saya%20ingin%20konsultasi%20pembuatan%20website"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-row-reverse items-center"
        aria-label="Chat WhatsApp Langsung"
      >
        {/* Proportional Floating WhatsApp Button (Bottom-Right) */}
        <div className="relative flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366] text-white shadow-lg shadow-slate-950/15 group-hover:shadow-xl group-hover:shadow-emerald-600/25 group-hover:scale-105 transition-all duration-300">
          <WhatsAppIcon className="w-6 h-6 relative z-10" />
        </div>

        {/* Clean Interactive Label Expanding to the Left */}
        <div className="mr-3 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-950/90 backdrop-blur-md text-white text-xs font-medium shadow-lg border border-white/10 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none">
          <span className="w-2 h-2 rounded-full bg-[#25D366]" />
          <span>Chat WhatsApp</span>
        </div>
      </a>
    </div>
  );
}
