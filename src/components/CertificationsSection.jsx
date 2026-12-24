import React, { useEffect } from 'react';
import { Award, BadgeCheck, Expand, FileBadge, Globe, X } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { Reveal } from './Reveal';

const certIcons = {
  'cse-cert': BadgeCheck,
  'malaysia-exchange': Globe,
  'prof-dev': Award,
  'research-conferences': FileBadge,
};

export function CertificationsSection({ selectedCert, onSelectCert }) {
  useEffect(() => {
    if (!selectedCert) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onSelectCert(null);
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCert, onSelectCert]);

  return (
    <section id="certifications" className="section-elevated py-24 lg:py-28 relative border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="08 · Certifications & Activities"
            title="Credentials & Professional Engagement"
            description="Verified eligibility, international exchange experience, continuing faculty development, and research conference participation."
          />
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {siteConfig.certifications.map((cert, idx) => {
            const Icon = certIcons[cert.id] || Award;
            return (
              <Reveal key={cert.id} delay={idx * 80}>
                <article className="h-full navy-card navy-card-interactive rounded-3xl overflow-hidden flex flex-col">
                  {/* Certificate Image or Styled Placeholder */}
                  <button
                    type="button"
                    onClick={() => onSelectCert(cert)}
                    className="group relative aspect-[16/9] w-full bg-[var(--bg-primary)] border-b border-[var(--border-subtle)] flex flex-col items-center justify-center p-6 text-center overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--steel-blue)]"
                    aria-label={`Inspect certificate preview for ${cert.title}`}
                  >
                    {cert.image ? (
                      <img
                        src={cert.image}
                        alt={cert.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <>
                        {/* Subtle certificate frame lines */}
                        <div className="absolute inset-4 rounded-xl border border-[var(--silver-mist)] pointer-events-none" />
                        <div className="relative z-10 flex flex-col items-center">
                          <div className="w-12 h-12 rounded-2xl bg-[var(--accent-soft)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-deep)] mb-3 group-hover:scale-105 transition-transform">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="font-ui text-[10px] uppercase tracking-[0.2em] text-[var(--accent-deep)] font-semibold">
                            Certificate Image Placeholder
                          </span>
                          <p className="mt-1.5 text-sm font-display font-bold text-[var(--text-primary)] max-w-xs">
                            {cert.title}
                          </p>
                          <p className="mt-1 text-[11px] font-ui text-[var(--text-muted)]">
                            {cert.placeholderHint}
                          </p>
                        </div>
                      </>
                    )}

                    <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#101C2C]/90 text-[11px] font-ui text-[#F4F6F8] border border-[#8FA8C3]/35">
                      <Expand className="w-3 h-3 text-[#8FA8C3]" />
                      Preview
                    </span>
                  </button>

                  {/* Card Details */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-ui text-[11px] uppercase tracking-wider text-[var(--accent-deep)] font-semibold">
                          {cert.category}
                        </span>
                        <span className="text-xs text-[var(--text-muted)]">{cert.issuer}</span>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                        {cert.title}
                      </h3>
                      <p className="text-description mt-2 text-sm text-[var(--text-secondary)]">
                        {cert.description}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#101C2C]/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => onSelectCert(null)}
        >
          <div
            className="w-full max-w-2xl rounded-3xl bg-[var(--bg-primary)] border border-[var(--border-strong)]/60 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[var(--border-subtle)]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent-deep)]">
                  {selectedCert.category} · {selectedCert.issuer}
                </p>
                <h3
                  id="cert-modal-title"
                  className="font-editorial text-xl font-bold text-[var(--text-primary)] mt-1"
                >
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectCert(null)}
                aria-label="Close certificate preview"
                className="p-2 rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {selectedCert.image ? (
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="w-full rounded-2xl border border-[var(--border-subtle)]"
                />
              ) : (
                <div className="aspect-[16/10] rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-secondary)]/65 flex flex-col items-center justify-center p-8 text-center">
                  <FileBadge className="w-12 h-12 text-[var(--accent-deep)] mb-3" />
                  <p className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    Certificate Scan Ready to Add
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)] max-w-md">
                    Save your certificate image at{' '}
                    <code className="font-mono text-[var(--text-primary)] underline decoration-[var(--accent)]">{selectedCert.placeholderHint}</code>{' '}
                    and set the <code className="font-mono text-[var(--text-primary)] underline decoration-[var(--accent)]">image</code> field in{' '}
                    <code className="font-mono text-[var(--text-primary)] underline decoration-[var(--accent)]">src/data/portfolioData.js</code>.
                  </p>
                </div>
              )}
              <p className="text-description text-sm text-[var(--text-secondary)]">
                {selectedCert.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
