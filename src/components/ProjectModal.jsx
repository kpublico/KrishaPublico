import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Film,
  Image as ImageIcon,
  Layers,
  Play,
  X,
} from 'lucide-react';

export function ProjectModal({ project, onClose }) {
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    setActiveTab('overview');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#101C2C]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[var(--surface-card)] border border-[var(--border-subtle)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 px-6 sm:px-8 py-5 bg-[var(--surface-card)] border-b border-[var(--border-subtle)]">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="font-ui text-[11px] uppercase tracking-widest text-[var(--accent-deep)] font-semibold">
                {project.code}
              </span>
              <span className="text-[var(--steel-blue)]">·</span>
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                {project.category}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]"
            >
              {project.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="p-2.5 rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Hero Preview Banner */}
        <div className="relative aspect-[16/8.5] w-full bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)] overflow-hidden">
          <img
            src={project.coverImage}
            alt={`${project.name} showcase`}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-3 left-4 right-4 sm:left-6 sm:right-6">
            <p className="inline-block px-3 py-1.5 rounded-lg bg-[#101C2C]/92 text-[11px] font-ui text-[#F4F6F8] border border-[#8FA8C3]/35">
              {project.coverCaption}
            </p>
          </div>
        </div>

        {/* Modal Tab Switcher */}
        <div className="px-6 sm:px-8 pt-6">
          <div
            role="tablist"
            aria-label="Project detail sections"
            className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]"
          >
            {[
              { id: 'overview', label: 'Overview & Features', icon: Layers },
              { id: 'screenshots', label: 'Screenshots', icon: ImageIcon },
              { id: 'demo', label: 'Demo Video', icon: Film },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-ui text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'btn-steel'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Panels */}
        <div className="p-6 sm:p-8 space-y-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent-deep)] mb-1.5">
                  Full Project Title
                </p>
                <p className="font-display text-lg font-semibold text-[var(--text-primary)] leading-snug">
                  {project.fullTitle}
                </p>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] mb-2">
                  Project Description
                </p>
                <p className="text-sm sm:text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
                  {project.shortDescription}
                </p>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] mb-3">
                  Core Capabilities
                </p>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-sm text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[var(--steel-blue)] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] mb-3">
                  Technologies Used
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--border-strong)]/40"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'screenshots' && (
            <div className="space-y-4">
              <p className="text-sm text-[var(--text-secondary)]">
                Visual gallery for <strong className="text-[var(--text-primary)]">{project.name}</strong>. Replace these slots with actual system screenshots in{' '}
                <code className="font-mono text-xs text-[var(--accent-deep)]">
                  public/images/projects/
                </code>{' '}
                and update <code className="font-mono text-xs text-[var(--accent-deep)]">src/data/portfolioData.js</code>.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {project.screenshotSlots.map((slot) => (
                  <figure
                    key={slot.id}
                    className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 flex flex-col"
                  >
                    <div className="aspect-[16/10] w-full bg-[var(--bg-secondary)] flex flex-col items-center justify-center relative overflow-hidden">
                      {slot.image ? (
                        <>
                          <img
                            src={slot.image}
                            alt={slot.title}
                            className="w-full h-full object-cover"
                          />
                          {slot.isPreviewArt && (
                            <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-md text-[10px] font-ui uppercase tracking-wider bg-[#F4F6F8] text-[#101C2C] border border-[#C7D0DA]">
                              Preview Mockup
                            </span>
                          )}
                        </>
                      ) : (
                        <div className="p-6 text-center flex flex-col items-center">
                          <div className="w-11 h-11 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-deep)] mb-3">
                            <ImageIcon className="w-5 h-5" />
                          </div>
                          <p className="text-xs font-semibold text-[var(--text-primary)]">
                            Screenshot Placeholder
                          </p>
                          <p className="mt-1 text-[11px] text-[var(--text-secondary)] max-w-[220px]">
                            {slot.caption}
                          </p>
                        </div>
                      )}
                    </div>
                    <figcaption className="p-3.5 border-t border-[var(--border-subtle)]">
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        {slot.title}
                      </p>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5">{slot.caption}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'demo' && (
            <div className="space-y-4">
              {project.demoVideo.available && project.demoVideo.embedUrl ? (
                <div className="aspect-video w-full rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-black">
                  <iframe
                    src={project.demoVideo.embedUrl}
                    title={`${project.name} Demonstration Video`}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="aspect-video w-full rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-secondary)]/65 flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-strong)] flex items-center justify-center text-[var(--accent-deep)] mb-4">
                    <Play className="w-7 h-7 ml-0.5" />
                  </div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-deep)] mb-1.5">
                    Demonstration Video Slot
                  </p>
                  <h4 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    {project.name} Walkthrough Video
                  </h4>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] max-w-md leading-relaxed">
                    {project.demoVideo.placeholderNote}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
