import React from 'react';

export default function Logo({ className = "h-9 w-9", textClassName = "text-xl", showText = true }) {
  return (
    <div className="flex items-center gap-2.5 group cursor-pointer select-none">
      {/* Icon Container */}
      <div className={`relative flex items-center justify-center rounded-xl bg-gradient-to-br from-white-400 via-white-500 to-white-700 shadow-md shadow-emerald-500/25 group-hover:shadow-emerald-500/35 group-hover:scale-105 transition-all duration-300 overflow-hidden ${className}`}>
        <img
          src="/logo.svg"
          alt="Grow With Code Logo"
          className="w-full h-full object-contain p-1.5"
        />
      </div>

      {/* Brand Text */}
      {showText && (
        <span className={`font-display font-bold tracking-tight text-[#0F172A] transition-colors ${textClassName}`}>
          Grow<span className="text-emerald-600 font-extrabold">WithCode</span>
        </span>
      )}
    </div>
  );
}