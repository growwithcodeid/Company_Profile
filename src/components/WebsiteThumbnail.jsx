import React, { useEffect, useRef, useState } from 'react';

/**
 * Renders a scaled-down, non-interactive live iframe preview of a website's
 * header/above-the-fold area, sized responsively to fit its container width.
 */
export default function WebsiteThumbnail({
  url,
  title,
  accentColor = '#059669',
  className = '',
  children,
}) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(0.28);
  const [loaded, setLoaded] = useState(false);

  const hasValidUrl = Boolean(url && url !== '#' && url.startsWith('http'));

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / 1280);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(135deg, ${accentColor} 0%, #0F172A 100%)`,
      }}
    >
      {hasValidUrl && (
        <iframe
          src={url}
          title={title}
          loading="lazy"
          tabIndex={-1}
          sandbox="allow-scripts allow-same-origin"
          onLoad={() => setLoaded(true)}
          className={`absolute top-0 left-0 border-0 pointer-events-none select-none bg-white transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            width: '1280px',
            height: '800px',
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        />
      )}

      {children}
    </div>
  );
}
