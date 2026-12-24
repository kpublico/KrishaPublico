import React, { useEffect, useState } from 'react';
import { Download, ExternalLink, FileText, Loader2, X } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import { createCvBlobUrl, downloadGeneratedCv } from '../utils/generateCvPdf';

export function CvPreviewModal({ open, onClose }) {
  const [blobUrl, setBlobUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return undefined;
    let active = true;
    let createdUrl = '';

    setLoading(true);
    setError('');
    createCvBlobUrl()
      .then((url) => {
        if (!active) {
          URL.revokeObjectURL(url);
          return;
        }
        createdUrl = url;
        setBlobUrl(url);
      })
      .catch(() => {
        if (active) setError('Could not generate the CV preview. Please try downloading instead.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      active = false;
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (createdUrl) URL.revokeObjectURL(createdUrl);
      setBlobUrl('');
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleDownload = async () => {
    setDownloading(true);
    setError('');
    try {
      await downloadGeneratedCv();
    } catch {
      setError('Failed to download PDF. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#101C2C]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl h-[90dvh] flex flex-col rounded-2xl sm:rounded-3xl bg-[var(--surface-card)] border border-[var(--border-subtle)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-[var(--border-subtle)] shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-deep)] shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3
                id="cv-modal-title"
                className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)] truncate"
              >
                Curriculum Vitae — {siteConfig.brand.fullName}
              </h3>
              <p className="text-[11px] font-ui text-[var(--text-muted)]">
                Live A4 PDF generated from your latest portfolio
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {blobUrl && (
              <a
                href={blobUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--steel-blue)]"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open</span>
              </a>
            )}
            <button
              type="button"
              onClick={handleDownload}
              disabled={downloading}
              className="btn-steel inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-60"
            >
              {downloading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>{downloading ? 'Generating...' : 'Download PDF'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="p-2 rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#1C3048]/10 overflow-hidden flex items-center justify-center">
          {loading ? (
            <div className="flex flex-col items-center gap-2.5 text-sm text-[var(--text-secondary)]">
              <Loader2 className="w-6 h-6 animate-spin text-[var(--steel-blue)]" />
              <span>Preparing your A4 Curriculum Vitae...</span>
            </div>
          ) : error ? (
            <div className="p-6 text-center text-sm text-[var(--text-secondary)]">{error}</div>
          ) : blobUrl ? (
            <iframe
              src={blobUrl}
              title="Resume Preview — Krisha Arellano Publico"
              className="w-full h-full border-0"
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
