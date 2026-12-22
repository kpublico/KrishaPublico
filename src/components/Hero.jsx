import React, { useState } from 'react';
import {
  ArrowRight,
  Download,
  MapPin,
  Sparkles,
  User,
} from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import { SocialIcon } from './SocialIcons';
import { useParallax } from '../hooks/useParallax';

export function Hero() {
  const [imageFailed, setImageFailed] = useState(false);
  const gridParallaxRef = useParallax(0.06, 22);
  const geoParallaxRef = useParallax(-0.1, 28);
  const frameBackParallaxRef = useParallax(0.09, 24);
  const portraitParallaxRef = useParallax(-0.06, 20);

  return (
    <section
      id="home"
      className="section-cloud relative min-h-screen flex items-center pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden"
    >
      {/* Subtle Technology-Inspired Geometric Background with Parallax */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div ref={gridParallaxRef} className="absolute -inset-6 tech-grid-bg opacity-55 will-change-transform" />
        <svg
          ref={geoParallaxRef}
          className="hidden xl:block absolute top-24 right-10 w-64 h-64 text-[var(--silver-mist)] opacity-75 will-change-transform"
          viewBox="0 0 240 240"
          fill="none"
        >
          <path d="M24 44H120L148 72H216" stroke="currentColor" strokeWidth="1.25" />
          <path d="M40 124H92L120 152H208" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="148" cy="72" r="3.5" fill="var(--steel-blue)" />
          <circle cx="120" cy="152" r="3.5" fill="var(--steel-blue)" />
          <circle cx="216" cy="72" r="3.5" stroke="var(--steel-blue)" strokeWidth="1.25" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left Identity Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Personal Brand Pill */}
            <div className="hero-enter inline-flex flex-wrap items-center gap-2.5 px-4 py-1.5 rounded-full bg-[var(--surface-card)] border border-[var(--border-subtle)] text-xs font-ui tracking-wider text-[var(--text-secondary)] shadow-sm">
              <span className="inline-flex h-2 w-2 rounded-full bg-[var(--steel-blue)]" />
              <span className="font-bold text-[var(--text-primary)]">KAP.</span>
              <span className="text-[var(--steel-blue)]">|</span>
              <span>{siteConfig.brand.subBrandTagline}</span>
            </div>

            {/* Name & Role */}
            <div className="hero-enter hero-enter-delay-1 space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.7rem] font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.08]">
                KRISHA ARELLANO{' '}
                <span className="text-[var(--deep-slate)] dark:text-[var(--steel-blue)]">
                  PUBLICO
                </span>
              </h1>
              <p className="font-ui text-xs sm:text-sm uppercase tracking-[0.22em] text-[var(--accent-deep)] font-semibold">
                {siteConfig.brand.shortTitle}
              </p>
            </div>

            {/* Signature Statement */}
            <blockquote className="hero-enter hero-enter-delay-2 pl-5 border-l-2 border-[var(--steel-blue)] text-lg sm:text-xl font-display font-semibold text-[var(--text-primary)] leading-snug max-w-2xl">
              “{siteConfig.brand.heroQuote}”
            </blockquote>

            {/* Short Introduction */}
            <p className="hero-enter hero-enter-delay-2 text-base sm:text-[16.5px] leading-relaxed text-[var(--text-secondary)] max-w-2xl">
              {siteConfig.brand.heroIntro}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-enter hero-enter-delay-3 flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="group btn-steel inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href={siteConfig.brand.cvPath}
                download={siteConfig.brand.cvDownloadName}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-ui navy-card navy-card-interactive text-[var(--text-primary)] font-semibold text-sm"
              >
                <Download className="w-4 h-4 text-[var(--accent-deep)]" />
                <span>Download My CV</span>
              </a>
            </div>

            {/* Social Links & Location Meta */}
            <div className="hero-enter hero-enter-delay-4 pt-4 flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-2.5" aria-label="Social Media Links">
                {siteConfig.contact.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.id === 'email' ? undefined : '_blank'}
                    rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                    aria-label={`${social.label} (${social.handle})`}
                    title={`${social.label}: ${social.handle}`}
                    className="w-10 h-10 rounded-xl navy-card flex items-center justify-center text-[var(--accent-deep)] hover:text-[var(--text-primary)] hover:border-[var(--steel-blue)] hover:-translate-y-0.5 transition-all"
                  >
                    <SocialIcon id={social.id} className="w-4 h-4" />
                  </a>
                ))}
              </div>

              <div className="hidden sm:block h-5 w-px bg-[var(--border-subtle)]" />

              <div className="inline-flex items-center gap-1.5 text-xs font-ui text-[var(--text-muted)]">
                <MapPin className="w-3.5 h-3.5 text-[var(--steel-blue)]" />
                <span>{siteConfig.brand.affiliation}</span>
              </div>
            </div>
          </div>

          {/* Right Profile Frame Column with Subtle Parallax */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="hero-enter hero-enter-delay-2 relative w-full max-w-[390px]">
              {/* Subtle geometric offset frame */}
              <div
                ref={frameBackParallaxRef}
                className="absolute -right-3.5 -bottom-3.5 w-full h-full rounded-[1.75rem] border border-[var(--silver-mist)] bg-[var(--bg-secondary)] pointer-events-none will-change-transform"
                aria-hidden="true"
              />

              {/* Main Portrait Card */}
              <div
                ref={portraitParallaxRef}
                className="relative rounded-[1.75rem] navy-card p-3.5 border border-[var(--border-subtle)] will-change-transform"
              >
                <div className="relative aspect-[4/5] w-full rounded-[1.25rem] overflow-hidden bg-[#101C2C] flex flex-col items-center justify-center">
                  {siteConfig.brand.profileImage && !imageFailed ? (
                    <img
                      src={siteConfig.brand.profileImage}
                      alt="Krisha Arellano Publico — Portrait"
                      onError={() => setImageFailed(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    /* Clean Midnight Navy & Silver Portrait Placeholder */
                    <div className="relative w-full h-full flex flex-col items-center justify-center p-8 text-center">
                      <div
                        className="absolute w-56 h-56 rounded-full border border-[#8FA8C3]/25"
                        aria-hidden="true"
                      />
                      <div
                        className="absolute w-72 h-72 rounded-full border border-dashed border-[#C7D0DA]/20"
                        aria-hidden="true"
                      />

                      <div className="relative z-10 flex flex-col items-center">
                        <div className="w-24 h-24 rounded-2xl bg-[#1C3048] border border-[#8FA8C3]/55 flex items-center justify-center shadow-md mb-5">
                          <span className="font-display text-3xl font-extrabold tracking-tight text-[#F4F6F8]">
                            KAP<span className="text-[#8FA8C3]">.</span>
                          </span>
                        </div>
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1C3048] border border-[#8FA8C3]/35 text-[11px] font-ui uppercase tracking-widest text-[#C7D0DA] mb-3">
                          <User className="w-3 h-3 text-[#8FA8C3]" />
                          <span>Profile Photo Placeholder</span>
                        </div>
                        <p className="text-sm font-semibold text-[#F4F6F8] max-w-[230px]">
                          Krisha Arellano Publico
                        </p>
                        <p className="mt-1 text-xs text-[#C7D0DA] max-w-[230px] leading-relaxed">
                          Add your portrait at{' '}
                          <code className="text-[#8FA8C3] font-ui font-medium text-[11px]">
                            public/images/profile.jpg
                          </code>{' '}
                          and set{' '}
                          <code className="text-[#8FA8C3] font-ui font-medium text-[11px]">
                            profileImage
                          </code>{' '}
                          in{' '}
                          <code className="text-[#8FA8C3] font-ui font-medium text-[11px]">
                            portfolioData.js
                          </code>
                          .
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Bottom Tagline Strip inside Frame */}
                  <div className="absolute bottom-3 inset-x-3 rounded-xl bg-[#1C3048]/95 border border-[#8FA8C3]/30 px-4 py-2.5 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[10px] font-ui uppercase tracking-[0.16em] text-[#8FA8C3]">
                        Personal Identity
                      </p>
                      <p className="text-xs text-[#F4F6F8] font-medium">
                        {siteConfig.brand.personalTagline}
                      </p>
                    </div>
                    <Sparkles className="w-4 h-4 text-[#8FA8C3] shrink-0" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
