import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, Expand, FileBadge, X } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { Reveal } from './Reveal';

export function CertificationsSection({ selectedCert, onSelectCert }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(siteConfig.certifications.map((c) => c.category)));
    return ['All', ...unique];
  }, []);

  const years = useMemo(() => {
    const unique = Array.from(
      new Set(siteConfig.certifications.map((c) => c.year).filter(Boolean))
    ).sort((a, b) => b - a);
    return ['All', ...unique];
  }, []);

  const filteredCerts = useMemo(() => {
    return siteConfig.certifications.filter((cert) => {
      if (selectedCategory !== 'All' && cert.category !== selectedCategory) return false;
      if (selectedYear !== 'All' && String(cert.year) !== String(selectedYear)) return false;
      return true;
    });
  }, [selectedCategory, selectedYear]);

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
    <section
      id="certifications"
      className="section-elevated py-24 lg:py-28 relative border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="08 · Certifications & Credentials"
            title="Verified Certificates, Honors & Activities"
            description="Official diploma, government eligibilities, academic and research awards, leadership recognitions, and conference certificates — organized by category."
          />
        </Reveal>

        {/* Category & Year Filter Bar */}
        <div className="navy-card rounded-2xl p-4 sm:p-5 mb-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter certificates by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-ui font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'btn-steel'
                    : 'bg-[var(--bg-primary)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:border-[var(--steel-blue)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <label htmlFor="cert-year-filter" className="text-xs font-ui text-[var(--text-muted)]">
              Year:
            </label>
            <select
              id="cert-year-filter"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-xs font-ui font-semibold text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)]"
            >
              {years.map((yr) => (
                <option key={yr} value={yr}>
                  {yr === 'All' ? 'All Years' : yr}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Certificate Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert, idx) => (
            <Reveal key={cert.id} variant="scale-in" delay={(idx % 6) * 60}>
              <article className="h-full navy-card navy-card-interactive rounded-3xl overflow-hidden flex flex-col">
                <button
                  type="button"
                  onClick={() => onSelectCert(cert)}
                  className="group relative aspect-[4/3] w-full bg-[var(--bg-primary)] border-b border-[var(--border-subtle)] overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--steel-blue)]"
                  aria-label={`View full certificate: ${cert.title}`}
                >
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={cert.title}
                      loading="lazy"
                      className="w-full h-full object-contain bg-[#FFFFFF] p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                      <FileBadge className="w-10 h-10 text-[var(--steel-blue)] mb-2" />
                      <p className="text-sm font-semibold text-[var(--text-primary)]">{cert.title}</p>
                    </div>
                  )}

                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#101C2C]/90 text-[11px] font-ui text-[#F4F6F8] border border-[#8FA8C3]/35">
                    <Expand className="w-3 h-3 text-[#8FA8C3]" />
                    View
                  </span>
                </button>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-3 min-w-0">
                  <div className="space-y-2 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-ui text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent-deep)] border border-[var(--border-subtle)] font-semibold">
                        {cert.category}
                      </span>
                      {cert.date && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-ui text-[var(--text-muted)]">
                          <Calendar className="w-3 h-3 text-[var(--steel-blue)]" />
                          {cert.date}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)] leading-snug break-words">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-ui font-medium text-[var(--accent-deep)]">
                      {cert.issuer}
                    </p>
                    <p className="text-description text-xs sm:text-sm text-[var(--text-secondary)]">
                      {cert.description}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Certificate Preview Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#101C2C]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => onSelectCert(null)}
        >
          <div
            className="w-full max-w-4xl max-h-[92dvh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-[var(--surface-card)] border border-[var(--border-subtle)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-5 sm:px-6 py-4 bg-[var(--surface-card)] border-b border-[var(--border-subtle)]">
              <div className="min-w-0">
                <p className="font-ui text-[11px] uppercase tracking-widest text-[var(--accent-deep)] font-semibold">
                  {selectedCert.category} · {selectedCert.issuer}
                  {selectedCert.date ? ` · ${selectedCert.date}` : ''}
                </p>
                <h3
                  id="cert-modal-title"
                  className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] mt-0.5 break-words"
                >
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectCert(null)}
                aria-label="Close certificate preview"
                className="p-2 rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-4">
              {selectedCert.image && (
                <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[#FFFFFF] flex items-center justify-center">
                  <img
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    className="w-full max-h-[68vh] object-contain"
                  />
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
