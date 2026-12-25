import React, { useCallback, useState } from 'react';
import { ArrowRight, CheckCircle2, Download, Eye, Loader2, MapPin } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import { SocialIcon } from './SocialIcons';
import { useParallax } from '../hooks/useParallax';
import { ProfileSlideshow } from './ProfileSlideshow';
import { CvPreviewModal } from './CvPreviewModal';
import { downloadGeneratedCv } from '../utils/generateCvPdf';

export function Hero() {
  const [cvPreviewOpen, setCvPreviewOpen] = useState(false);
  const handleCloseCvPreview = useCallback(() => setCvPreviewOpen(false), []);
  const [cvDownloading, setCvDownloading] = useState(false);
  const [cvStatus, setCvStatus] = useState(null); // { type: 'success'|'error', text: string }
  const [slideCaption, setSlideCaption] = useState('Dreams into Reality.');

  const handleDownloadCv = async () => {
    setCvDownloading(true);
    setCvStatus(null);
    try {
      await downloadGeneratedCv();
      setCvStatus({ type: 'success', text: 'Downloaded Krisha_Publico_CV.pdf' });
      setTimeout(() => setCvStatus(null), 3500);
    } catch {
      setCvStatus({ type: 'error', text: 'Could not generate CV PDF. Please try again.' });
      setTimeout(() => setCvStatus(null), 4000);
    } finally {
      setCvDownloading(false);
    }
  };
  const gridParallaxRef = useParallax(0.06, 22);
  const geoParallaxRef = useParallax(-0.1, 28);
  const frameBackParallaxRef = useParallax(0.09, 24);
  const portraitParallaxRef = useParallax(-0.06, 20);

  return (
    <section
      id="home"
      className="section-cloud relative min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 overflow-hidden"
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
              <h1 className="font-display text-[clamp(1.85rem,6.8vw,3.7rem)] font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.08] break-words">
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
            <p className="hero-enter hero-enter-delay-2 about-description text-base sm:text-[16.5px] text-[var(--text-secondary)] max-w-2xl">
              {siteConfig.brand.heroIntro}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-enter hero-enter-delay-3 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="group btn-steel inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm w-full sm:w-auto"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <button
                type="button"
                onClick={() => setCvPreviewOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-ui border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] hover:border-[var(--steel-blue)] font-semibold text-sm transition-colors cursor-pointer w-full sm:w-auto"
              >
                <Eye className="w-4 h-4 text-[var(--steel-blue)]" />
                <span>Preview CV</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadCv}
                disabled={cvDownloading}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-ui navy-card navy-card-interactive text-[var(--text-primary)] font-semibold text-sm w-full sm:w-auto cursor-pointer disabled:opacity-60"
              >
                {cvDownloading ? (
                  <Loader2 className="w-4 h-4 text-[var(--accent-deep)] animate-spin" />
                ) : (
                  <Download className="w-4 h-4 text-[var(--accent-deep)]" />
                )}
                <span>{cvDownloading ? 'Generating PDF...' : 'Download My CV'}</span>
              </button>
            </div>

            {cvStatus && (
              <p
                role="status"
                className="inline-flex items-center gap-2 text-xs font-ui font-medium px-3.5 py-2 rounded-xl bg-[#101C2C] text-[#F4F6F8] border border-[#8FA8C3]/35"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#8FA8C3]" />
                <span>{cvStatus.text}</span>
              </p>
            )}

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
            <div className="hero-enter hero-enter-delay-2 relative w-full max-w-[390px] pr-2 pb-2 sm:pr-3.5 sm:pb-3.5">
              {/* Subtle geometric offset frame */}
              <div
                ref={frameBackParallaxRef}
                className="absolute right-0 bottom-0 left-2 top-2 sm:left-3.5 sm:top-3.5 rounded-[1.75rem] border border-[var(--silver-mist)] bg-[var(--bg-secondary)] pointer-events-none will-change-transform"
                aria-hidden="true"
              />

              {/* Main Portrait Card */}
              <div
                ref={portraitParallaxRef}
                className="relative rounded-[1.75rem] navy-card p-3.5 border border-[var(--border-subtle)] will-change-transform"
              >
                <div className="relative aspect-[4/5] w-full rounded-[1.25rem] overflow-hidden bg-[#101C2C]">
                  <ProfileSlideshow
                    fallbackImage="./images/gallery/graduation-portrait.jpg"
                    onCaptionChange={setSlideCaption}
                  />
                </div>
                <p
                  key={slideCaption}
                  className="hero-enter font-caption-script mt-3.5 min-h-[2rem] text-center text-2xl sm:text-[26px] text-[var(--text-secondary)] font-normal"
                >
                  {slideCaption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CvPreviewModal open={cvPreviewOpen} onClose={handleCloseCvPreview} />
    </section>
  );
}
