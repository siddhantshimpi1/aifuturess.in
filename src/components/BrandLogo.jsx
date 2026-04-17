import React from 'react';

/**
 * Vector wordmark + mark (no raster background). Works on white and dark footers.
 * variant: "dark" = navy text for light backgrounds; "light" = white text for dark backgrounds.
 */
export default function BrandLogo({ variant = 'dark', className = '', compact = false }) {
  const onLight = variant === 'dark';
  const primary = onLight ? '#002244' : '#ffffff';
  const sub = onLight ? '#0055A4' : '#B8D9F0';

  return (
    <div className={`flex items-center gap-2 sm:gap-3 min-w-0 ${className}`}>
      <div
        className={`flex-shrink-0 ${compact ? 'h-9 w-9 sm:h-10 sm:w-10' : 'h-10 w-10 sm:h-12 sm:w-12'}`}
        aria-hidden
      >
        <svg viewBox="0 0 64 64" className="h-full w-full" role="img">
          <defs>
            <linearGradient id="af-mark" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={onLight ? '#0055A4' : '#ffffff'} />
              <stop offset="100%" stopColor={onLight ? '#84CFEB' : '#84CFEB'} />
            </linearGradient>
          </defs>
          <path
            d="M18 44c8-18 20-28 32-30 4-.5 8 0 10 2-6 1-12 5-16 11-5 7-7 15-6 23-4-2-8-4-12-4-3 0-6 1-8 2z"
            fill="url(#af-mark)"
            opacity={onLight ? 1 : 0.95}
          />
          <path
            d="M14 24c10-6 22-7 34-2-8 0-16 3-22 9-5 5-8 12-8 19-6-4-10-10-11-17-.5-4 0-7 2-9z"
            fill={onLight ? '#4097CF' : '#E8F4FC'}
            opacity={onLight ? 0.55 : 0.35}
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none min-w-0 text-left">
        <span
          className={`font-black tracking-tight truncate ${
            compact ? 'text-base sm:text-lg md:text-xl' : 'text-lg sm:text-xl md:text-2xl'
          }`}
          style={{ color: primary }}
        >
          AI FUTURESS
        </span>
        <span
          className={`font-bold uppercase tracking-[0.18em] truncate ${
            compact ? 'text-[8px] sm:text-[9px]' : 'text-[9px] sm:text-[10px]'
          }`}
          style={{ color: sub }}
        >
          Intelligence Redefined
        </span>
      </div>
    </div>
  );
}
