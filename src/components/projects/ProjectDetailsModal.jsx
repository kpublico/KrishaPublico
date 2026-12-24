import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileArchive,
  FileText,
  Globe,
  Image as ImageIcon,
  Layers,
  Pencil,
  Trash2,
  X,
} from 'lucide-react';
import { SocialIcon } from '../SocialIcons';

export function ProjectDetailsModal({
  project,
  isAdmin,
  onClose,
  onEdit,
  onDelete,
  onToggleStatus,
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setActiveTab('overview');
  }, [project?.project_id]);

  useEffect(() => {
    if (!project) return undefined;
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
  }, [project, onClose]);

  if (!project) return null;

  const files = project.files || [];
  const images = files.filter((f) => f.file_kind === 'image');
  const docs = files.filter((f) => f.file_kind === 'document');
  const archives = files.filter((f) => f.file_kind === 'archive');
  const techList = project.technologies_list || String(project.technologies || '').split(',').map((t) => t.trim()).filter(Boolean);

  const shareUrl = `${window.location.origin}/?project=${encodeURIComponent(project.slug)}#projects`;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#101C2C]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="proj-detail-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92dvh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-[var(--surface-card)] border border-[var(--border-subtle)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 px-6 sm:px-8 py-5 bg-[var(--surface-card)] border-b border-[var(--border-subtle)]">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="font-ui text-[11px] uppercase tracking-widest text-[var(--accent-deep)] font-semibold">
                {project.category}
              </span>
              {project.status === 'draft' && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-ui font-semibold uppercase bg-[#101C2C] text-[#F4F6F8]">
                  Draft
                </span>
              )}
            </div>
            <h3 id="proj-detail-title" className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="p-2.5 rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cover Thumbnail */}
        {project.thumbnail_path && (
          <div className="aspect-[16/8.5] w-full bg-[#101C2C] border-b border-[var(--border-subtle)] overflow-hidden">
            <img src={project.thumbnail_path} alt={project.title} className="w-full h-full object-cover" />
          </div>
        )}

        {/* Quick Action Bar */}
        <div className="px-6 sm:px-8 pt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-steel inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold"
              >
                <ExternalLink className="w-4 h-4" />
                <span>View Project</span>
              </a>
            )}
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--steel-blue)]"
              >
                <SocialIcon id="github" className="w-4 h-4" />
                <span>View Source Code</span>
              </a>
            )}
            <button
              type="button"
              onClick={handleCopyUrl}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-[var(--steel-blue)]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Link Copied!' : 'Copy Project URL'}</span>
            </button>
          </div>

          {isAdmin && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleStatus(project)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--steel-blue)] cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-[var(--steel-blue)]" />
                <span>{project.status === 'published' ? 'Unpublish' : 'Publish'}</span>
              </button>
              <button
                type="button"
                onClick={() => onEdit(project)}
                className="p-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--accent-deep)] hover:border-[var(--steel-blue)] cursor-pointer"
                aria-label="Edit project"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onDelete(project)}
                className="p-2 rounded-xl bg-[#101C2C] text-[#F4F6F8] hover:bg-[#1C3048] cursor-pointer"
                aria-label="Delete project"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="px-6 sm:px-8 pt-5">
          <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
            {[
              { id: 'overview', label: 'Overview', icon: Layers },
              { id: 'files', label: `Files & Source (${images.length + docs.length + archives.length})`, icon: FileArchive },
              ...(project.live_url ? [{ id: 'preview', label: 'Live Preview', icon: Globe }] : []),
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    activeTab === tab.id ? 'btn-steel' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {activeTab === 'overview' && (
            <div className="space-y-5">
              {project.full_title && (
                <div>
                  <p className="font-ui text-[11px] uppercase tracking-widest text-[var(--accent-deep)] font-semibold mb-1">
                    Full Title
                  </p>
                  <p className="font-display text-lg font-semibold text-[var(--text-primary)] leading-snug">
                    {project.full_title}
                  </p>
                </div>
              )}

              {project.description && (
                <div>
                  <p className="font-ui text-[11px] uppercase tracking-widest text-[var(--text-muted)] font-semibold mb-2">
                    Project Description
                  </p>
                  <p className="project-description text-sm sm:text-[15.5px] text-[var(--text-secondary)] whitespace-pre-line">
                    {project.description}
                  </p>
                </div>
              )}

              <div>
                <p className="font-ui text-[11px] uppercase tracking-widest text-[var(--text-muted)] font-semibold mb-2.5">
                  Technologies Used
                </p>
                <div className="flex flex-wrap gap-2">
                  {techList.map((tech) => (
                    <span
                      key={tech}
                      className="px-3.5 py-1.5 rounded-xl text-xs font-ui font-semibold bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'files' && (
            <div className="space-y-6">
              {archives.length > 0 && (
                <div className="space-y-2.5">
                  <p className="font-ui text-xs uppercase tracking-wider text-[var(--accent-deep)] font-semibold">
                    Source Code Archives (.ZIP)
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {archives.map((file) => (
                      <a
                        key={file.file_id}
                        href={file.file_path}
                        download={file.file_name}
                        className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] hover:border-[var(--steel-blue)]"
                      >
                        <span className="flex items-center gap-2.5 min-w-0 text-sm font-semibold text-[var(--text-primary)]">
                          <FileArchive className="w-4 h-4 text-[var(--steel-blue)] shrink-0" />
                          <span className="truncate">{file.file_name}</span>
                        </span>
                        <Download className="w-4 h-4 text-[var(--steel-blue)] shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {docs.length > 0 && (
                <div className="space-y-2.5">
                  <p className="font-ui text-xs uppercase tracking-wider text-[var(--accent-deep)] font-semibold">
                    Documents
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {docs.map((file) => (
                      <a
                        key={file.file_id}
                        href={file.file_path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] hover:border-[var(--steel-blue)]"
                      >
                        <span className="flex items-center gap-2.5 min-w-0 text-sm font-semibold text-[var(--text-primary)]">
                          <FileText className="w-4 h-4 text-[var(--steel-blue)] shrink-0" />
                          <span className="truncate">{file.file_name}</span>
                        </span>
                        <Download className="w-4 h-4 text-[var(--steel-blue)] shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {images.length > 0 && (
                <div className="space-y-2.5">
                  <p className="font-ui text-xs uppercase tracking-wider text-[var(--accent-deep)] font-semibold">
                    Screenshots
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {images.map((img) => (
                      <figure key={img.file_id} className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
                        <img src={img.file_path} alt={img.file_name} className="w-full aspect-[16/10] object-cover" />
                        <figcaption className="px-3 py-2 text-xs text-[var(--text-muted)] truncate">{img.file_name}</figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}

              {images.length === 0 && docs.length === 0 && archives.length === 0 && (
                <div className="text-center py-8 text-sm text-[var(--text-muted)] flex flex-col items-center gap-2">
                  <ImageIcon className="w-8 h-8 text-[var(--steel-blue)]" />
                  <p>No additional files uploaded for this project yet.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'preview' && project.live_url && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                <span>Live preview of {project.live_url}</span>
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--text-primary)] font-semibold underline decoration-[var(--steel-blue)]"
                >
                  Open in new tab <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="aspect-video w-full rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-white">
                <iframe
                  src={project.live_url}
                  title={`${project.title} Live Preview`}
                  className="w-full h-full"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
