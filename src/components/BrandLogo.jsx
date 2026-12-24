import React from 'react';

/**
 * Original Krisha Publico (KP) architectural monogram logo.
 * Variants:
 * - "icon": square monogram mark (great for navbar, avatar, favicon contexts)
 * - "full": monogram mark paired with KRISH A PUBLICO editorial wordmark
 * Tones:
 * - "auto": adapts automatically to light/dark portfolio theme via CSS variables
 * - "light": explicit dark-ink styling for light surfaces
 * - "dark": explicit soft-white styling for Midnight Navy / dark surfaces
 */
export function BrandLogo({ variant = 'icon', tone = 'auto', size = 38, className = '' }) {
  const strokePrimary =
    tone === 'dark'
      ? '#F4F6F8'
      : tone === 'light'
        ? '#101C2C'
        : 'var(--text-primary)';
  const accent = '#8FA8C3';
  const dotFill =
    tone === 'dark' ? '#8FA8C3' : tone === 'light' ? '#101C2C' : 'var(--steel-blue)';
  const subtitleColor =
    tone === 'dark' ? '#8FA8C3' : tone === 'light' ? 'rgba(28, 48, 72, 0.72)' : 'var(--text-muted)';

  const monogram = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
    >
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="15"
        stroke={accent}
        strokeOpacity="0.65"
        strokeWidth="1.75"
      />
      <path
        d="M47 11H52.5V16.5"
        stroke={accent}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.5 16.5V47.5"
        stroke={strokePrimary}
        strokeWidth="4.1"
        strokeLinecap="round"
      />
      <path
        d="M18.5 16.5H31.5C38.8 16.5 43.8 20.6 43.8 26.5C43.8 32.4 38.8 36.2 31.5 36.2H25.2"
        stroke={strokePrimary}
        strokeWidth="4.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27.8 33.4L42.2 47.5"
        stroke={accent}
        strokeWidth="4.1"
        strokeLinecap="round"
      />
      <circle cx="48.5" cy="46.2" r="2.8" fill={dotFill} />
    </svg>
  );

  if (variant === 'icon') {
    return <span className={`inline-flex items-center ${className}`}>{monogram}</span>;
  }

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {monogram}
      <span
        className="h-7 w-px shrink-0"
        style={{
          backgroundColor:
            tone === 'dark' ? 'rgba(199, 208, 218, 0.25)' : 'var(--border-subtle)',
        }}
        aria-hidden="true"
      />
      <span className="flex flex-col leading-none">
        <span
          className="font-display text-sm sm:text-[15px] font-extrabold tracking-[0.09em] whitespace-nowrap"
          style={{ color: strokePrimary }}
        >
          KRISHA PUBLICO
        </span>
        <span
          className="font-ui text-[9px] font-semibold uppercase tracking-[0.22em] mt-1 whitespace-nowrap"
          style={{ color: subtitleColor }}
        >
          IT Professional · Educator
        </span>
      </span>
    </span>
  );
}
