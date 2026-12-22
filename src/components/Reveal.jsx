import React from 'react';
import { useReveal } from '../hooks/useReveal';

export function Reveal({
  children,
  className = '',
  delay = 0,
  variant = 'fade-up',
  once = false,
}) {
  const { ref, isVisible, exitDirection } = useReveal({ once });

  return (
    <div
      ref={ref}
      style={{ transitionDelay: isVisible ? `${delay}ms` : '0ms' }}
      className={`reveal reveal-${variant} ${
        isVisible ? 'is-visible' : `exit-${exitDirection}`
      } ${className}`}
    >
      {children}
    </div>
  );
}
