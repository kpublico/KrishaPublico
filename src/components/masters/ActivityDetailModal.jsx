import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Calendar,
  ExternalLink,
  Eye,
  FileText,
  Pencil,
  Tag,
  Trash2,
  X,
  Download,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

function formatDate(dateStr) {
  if (!dateStr) return '—';
  const ymd = String(dateStr).slice(0, 10);
  const parsed = new Date(`${ymd}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function ActivityDetailModal({
  activity,
  isAdmin,
  onClose,
  onEdit,
  onDelete,
}) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [previewDoc, setPreviewDoc] = useState(null);

  useEffect(() => {
    setActiveImageIdx(0);
    setPreviewDoc(null);
  }, [activity?.activity_id]);

  useEffect(() => {
    if (!activity) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activity, onClose]);

  if (!activity) return null;

  const images = (activity.media || []).filter((m) => m.media_type === 'image');
  const documents = (activity.media || []).filter((m) => m.media_type === 'document');
  const currentImage = images[activeImageIdx] || null;
  const tagList = String(activity.tags || '')
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#101C2C]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="activity-detail-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92dvh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-[var(--surface-card)] border border-[var(--border-subtle)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-start justify-between gap-3 px-4 sm:px-8 py-4 sm:py-5 bg-[var(--surface-card)] border-b border-[var(--border-subtle)]">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-ui font-semibold uppercase tracking-wider bg-[var(--accent-soft)] text-[var(--accent-deep)] border border-[var(--border-subtle)]">
                {activity.category_name}
              </span>
              {activity.status === 'draft' && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-ui font-semibold uppercase tracking-wider bg-[#101C2C] text-[#F4F6F8]">
                  Draft
                </span>
              )}
            </div>
            <h3
              id="activity-detail-title"
              className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-snug"
            >
              {activity.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close activity details"
            className="p-2.5 rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--steel-blue)] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-8 space-y-5 sm:space-y-6">
          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--text-secondary)]">
            <span className="inline-flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[var(--steel-blue)]" />
              <strong className="font-semibold text-[var(--text-primary)]">Course:</strong>
              <span>{activity.subject_name}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[var(--steel-blue)]" />
              <strong className="font-semibold text-[var(--text-primary)]">Date:</strong>
              <span>{formatDate(activity.activity_date)}</span>
            </span>
          </div>

          {tagList.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <Tag className="w-3.5 h-3.5 text-[var(--steel-blue)] shrink-0" />
              {tagList.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-ui font-medium bg-[var(--bg-primary)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Responsive Image Gallery */}
          {images.length > 0 && (
            <div className="space-y-3">
              <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#101C2C] border border-[var(--border-subtle)]">
                <img
                  src={currentImage.file_path}
                  alt={currentImage.file_name}
                  className="w-full h-full object-contain bg-[#101C2C]"
                />
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1))
                      }
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-[#101C2C]/80 text-[#F4F6F8] hover:bg-[#8FA8C3] hover:text-[#101C2C] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1))
                      }
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-[#101C2C]/80 text-[#F4F6F8] hover:bg-[#8FA8C3] hover:text-[#101C2C] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {images.map((img, i) => (
                    <button
                      key={img.media_id}
                      type="button"
                      onClick={() => setActiveImageIdx(i)}
                      className={`shrink-0 w-20 h-14 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        i === activeImageIdx
                          ? 'border-[var(--steel-blue)]'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img.file_path}
                        alt={img.file_name}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Description */}
          {activity.description && (
            <div className="space-y-2">
              <h4 className="font-ui text-xs uppercase tracking-[0.18em] text-[var(--accent-deep)] font-semibold">
                Activity Overview
              </h4>
              <p className="text-description text-sm sm:text-[15.5px] text-[var(--text-secondary)] whitespace-pre-line">
                {activity.description}
              </p>
            </div>
          )}

          {/* Attached Documents */}
          {documents.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-ui text-xs uppercase tracking-[0.18em] text-[var(--accent-deep)] font-semibold">
                Attached Documents ({documents.length})
              </h4>
              <div className="grid sm:grid-cols-2 gap-3">
                {documents.map((doc) => {
                  const ext = String(doc.file_name || '').split('.').pop().toLowerCase();
                  const isPdf = ext === 'pdf';
                  return (
                    <div
                      key={doc.media_id}
                      className="flex items-center justify-between gap-2.5 p-3.5 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] hover:border-[var(--steel-blue)] transition-all"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] flex items-center justify-center text-[var(--accent-deep)] shrink-0">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                            {doc.file_name}
                          </p>
                          <p className="text-[11px] font-ui text-[var(--text-muted)] uppercase truncate">
                            {ext || 'FILE'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {isPdf && (
                          <button
                            type="button"
                            onClick={() =>
                              setPreviewDoc((prev) =>
                                prev?.media_id === doc.media_id ? null : doc
                              )
                            }
                            aria-label={`Preview ${doc.file_name}`}
                            title="Preview PDF"
                            className="p-2 rounded-lg border border-[var(--border-subtle)] text-[var(--accent-deep)] hover:border-[var(--steel-blue)] hover:text-[var(--text-primary)] cursor-pointer"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        )}
                        <a
                          href={doc.file_path}
                          download={doc.file_name}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Download ${doc.file_name}`}
                          title="Open or download file"
                          className="p-2 rounded-lg border border-[var(--border-subtle)] text-[var(--steel-blue)] hover:border-[var(--steel-blue)] hover:text-[var(--text-primary)]"
                        >
                          <Download className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

              {previewDoc && (
                <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
                  <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-[var(--border-subtle)] bg-[var(--surface-card)]">
                    <p className="text-xs font-semibold text-[var(--text-primary)] truncate">
                      Preview: {previewDoc.file_name}
                    </p>
                    <button
                      type="button"
                      onClick={() => setPreviewDoc(null)}
                      aria-label="Close PDF preview"
                      className="p-1 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <iframe
                    src={previewDoc.file_path}
                    title={`PDF Preview: ${previewDoc.file_name}`}
                    className="w-full h-[55dvh] min-h-[260px] max-h-[520px] bg-white"
                  />
                </div>
              )}
            </div>
          )}

          {/* External Link & Admin Actions */}
          <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
            <div>
              {activity.external_link && (
                <a
                  href={activity.external_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent-soft)] border border-[var(--border-subtle)] text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--steel-blue)] transition-all"
                >
                  <ExternalLink className="w-4 h-4 text-[var(--steel-blue)]" />
                  <span>Open External Link</span>
                </a>
              )}
            </div>

            {isAdmin && (
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onEdit(activity)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--steel-blue)] transition-colors cursor-pointer"
                >
                  <Pencil className="w-4 h-4 text-[var(--accent-deep)]" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(activity)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#101C2C] text-[#F4F6F8] text-sm font-semibold hover:bg-[#1C3048] transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4 text-[#8FA8C3]" />
                  <span>Delete</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
