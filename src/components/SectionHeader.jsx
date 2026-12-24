import React from 'react';
import { Reveal } from './Reveal';

export function SectionHeader({ eyebrow, title, description, align = 'left' }) {
  const isCentered = align === 'center';

  return (
    <div className={`mb-12 md:mb-14 ${isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}`}>
      <Reveal variant="fade-in" delay={0}>
        <div
          className={`inline-flex items-center gap-2.5 mb-3 ${
            isCentered ? 'justify-center' : ''
          }`}
        >
          <span className="h-[2px] w-7 bg-[var(--steel-blue)]" aria-hidden="true" />
          <span className="font-ui text-xs uppercase tracking-[0.2em] text-[var(--accent-deep)] font-semibold">
            {eyebrow}
          </span>
        </div>
      </Reveal>
      <Reveal variant="fade-up" delay={70}>
        <h2 className="font-display text-[clamp(1.65rem,4.5vw,2.35rem)] font-bold tracking-tight text-[var(--text-primary)] leading-tight">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal variant="fade-up" delay={140}>
          <p
            className={`mt-3.5 text-base sm:text-[17px] text-[var(--text-secondary)] ${
              isCentered ? 'leading-relaxed' : 'text-description'
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
