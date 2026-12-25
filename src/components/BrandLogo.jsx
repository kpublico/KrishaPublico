import React from 'react';

/**
 * Krisha Publico's chosen minimalist geometric KP line-art logo.
 * Infinitely sharp vector SVG traced faithfully from her approved mark.
 *
 * Variants:
 * - "icon": standalone KP line-art mark (navbar / compact header)
 * - "full": KP mark paired with KRISHA PUBLICO editorial wordmark (footer / branding)
 * Tones:
 * - "auto": adapts automatically to light/dark portfolio theme via CSS variables
 * - "light": dark ink (#101C2C) for light surfaces
 * - "dark": soft white (#F4F6F8) for Midnight Navy / dark surfaces
 */
export function BrandLogo({ variant = 'icon', tone = 'auto', size = 40, className = '' }) {
  const strokeColor =
    tone === 'dark'
      ? '#F4F6F8'
      : tone === 'light'
        ? '#101C2C'
        : 'var(--text-primary)';
  const subtitleColor =
    tone === 'dark'
      ? '#8FA8C3'
      : tone === 'light'
        ? 'rgba(28, 48, 72, 0.72)'
        : 'var(--text-muted)';

  const mark = (
    <svg
      width={size}
      height={size}
      viewBox="18 10 66 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-300 group-hover:scale-[1.04]"
    >
      {/* Left vertical bar of K (beveled ends) */}
      <polygon points="29,21 31.8,24.2 31.8,56.8 29,53.6" fill={strokeColor} />
      {/* K chevron + right vertical stem */}
      <path
        d="M55.2 15.8 L35.2 38.4 L55.4 64.2 V85.8"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinecap="butt"
        strokeLinejoin="miter"
        fill="none"
      />
      {/* P vertical stem + open sweeping circular arch */}
      <path
        d="M49.2 81.2 V46.8 C49.2 35.8 57.8 30.8 66.2 32.8 C74.8 34.8 78.6 43.2 76.2 51.8 C74.8 56.8 71.8 60.2 68.4 62.6"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinecap="butt"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );

  if (variant === 'icon') {
    return <span className={`inline-flex items-center ${className}`}>{mark}</span>;
  }

  return (
    <span className={`inline-flex items-center gap-3.5 ${className}`}>
      {mark}
      <span
        className="h-8 w-px shrink-0"
        style={{
          backgroundColor:
            tone === 'dark' ? 'rgba(199, 208, 218, 0.25)' : 'var(--border-subtle)',
        }}
        aria-hidden="true"
      />
      <span className="flex flex-col leading-none min-w-0">
        <span
          className="font-display text-xs sm:text-[15px] font-extrabold tracking-[0.09em] sm:tracking-[0.11em]"
          style={{ color: strokeColor }}
        >
          KRISHA PUBLICO
        </span>
        <span
          className="font-ui text-[8.5px] sm:text-[9px] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.22em] mt-1.5"
          style={{ color: subtitleColor }}
        >
          IT Professional · Educator
        </span>
      </span>
    </span>
  );
}
