import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  Eye,
  EyeOff,
  FileArchive,
  Layers,
  Lock,
  LogOut,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import {
  deleteProject,
  fetchProjectBySlug,
  fetchProjects,
  toggleProjectStatus,
} from '../api/projectsApi';
import { fetchCurrentUser, logoutAdmin } from '../api/mastersApi';
import { SectionHeader } from './SectionHeader';
import { Reveal } from './Reveal';
import { useParallax } from '../hooks/useParallax';
import { SocialIcon } from './SocialIcons';
import { AdminLoginModal } from './masters/AdminLoginModal';
import { ProjectFormModal } from './projects/ProjectFormModal';
import { ProjectDetailsModal } from './projects/ProjectDetailsModal';

function normalizeStaticProject(p) {
  return {
    project_id: p.id,
    slug: p.id,
    title: p.name,
    full_title: p.fullTitle,
    category: p.category,
    description: p.shortDescription,
    technologies: (p.technologies || []).join(', '),
    technologies_list: p.technologies || [],
    impact_context: p.impactContext,
    thumbnail_path: p.coverImage,
    live_url: null,
    github_url: p.githubUrl || null,
    status: 'published',
    is_featured: 1,
    files: [],
    isStaticFallback: true,
  };
}

function ProjectCard({
  project,
  idx,
  isAdmin,
  onViewDetails,
  onEdit,
  onDelete,
  onToggleStatus,
}) {
  const imgParallaxRef = useParallax(-0.05, 16);
  const techList =
    project.technologies_list ||
    String(project.technologies || '')
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
  const archiveCount = (project.files || []).filter((f) => f.file_kind === 'archive').length;

  return (
    <Reveal variant="scale-in" delay={(idx % 4) * 110}>
      <article className="group h-full min-w-0 navy-card navy-card-interactive rounded-3xl overflow-hidden flex flex-col">
        {/* Project Visual Preview with subtle parallax */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101C2C] border-b border-[var(--border-subtle)]">
          <div ref={imgParallaxRef} className="w-full h-full will-change-transform">
            {project.thumbnail_path ? (
              <img
                src={project.thumbnail_path}
                alt={`${project.title} — ${project.category} preview`}
                loading="lazy"
                className="w-full h-full object-cover scale-105 transition-transform duration-700 ease-out group-hover:scale-110"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#101C2C] to-[#1C3048] flex flex-col items-center justify-center p-6 text-center">
                <Layers className="w-10 h-10 text-[#8FA8C3] mb-2" />
                <span className="text-xs font-ui uppercase tracking-[0.2em] text-[#C7D0DA]">
                  {project.category}
                </span>
              </div>
            )}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#101C2C]/80 via-transparent to-transparent pointer-events-none" />

          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full text-[11px] font-ui font-medium bg-[#1C3048]/92 text-[#F4F6F8] border border-[#8FA8C3]/40 truncate">
              {project.category}
            </span>
            {project.status === 'draft' && (
              <span className="px-2.5 py-1 rounded-full text-[10px] font-ui font-semibold uppercase bg-[#F4F6F8] text-[#101C2C] shrink-0">
                Draft
              </span>
            )}
          </div>

          <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-[11px] font-ui text-[#F4F6F8]">
            <span className="inline-flex items-center gap-1.5">
              {project.live_url ? (
                <>
                  <ExternalLink className="w-3.5 h-3.5 text-[#8FA8C3]" />
                  Live Deployed
                </>
              ) : (
                <>
                  <Layers className="w-3.5 h-3.5 text-[#8FA8C3]" />
                  Project Showcase
                </>
              )}
            </span>
            {archiveCount > 0 && (
              <span className="inline-flex items-center gap-1 text-[#F4F6F8]">
                <FileArchive className="w-3.5 h-3.5 text-[#8FA8C3]" />
                {archiveCount} ZIP
              </span>
            )}
          </div>
        </div>

        {/* Project Body */}
        <div className="p-5 sm:p-7 lg:p-8 flex-1 flex flex-col justify-between space-y-6 min-w-0">
          <div className="space-y-2.5 min-w-0">
            <h3 className="font-display text-2xl sm:text-[1.65rem] font-bold text-[var(--text-primary)] break-words group-hover:text-[var(--deep-slate)] dark:group-hover:text-[var(--steel-blue)] transition-all duration-300 group-hover:translate-x-0.5">
              {project.title}
            </h3>
            {project.full_title && (
              <p className="text-xs sm:text-sm font-medium text-[var(--accent-deep)] leading-snug">
                {project.full_title}
              </p>
            )}
            {project.description && (
              <p className="project-description text-sm sm:text-[15px] text-[var(--text-secondary)] line-clamp-3">
                {project.description}
              </p>
            )}
          </div>

          <div className="space-y-5 pt-2">
            {/* Tech Stack */}
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-ui uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
                <Layers className="w-3.5 h-3.5 text-[var(--steel-blue)]" />
                <span>Technologies Used</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {techList.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-ui font-medium bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--border-subtle)] transition-colors duration-200 group-hover:border-[var(--steel-blue)]/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                {project.live_url ? (
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn btn-steel inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onViewDetails(project)}
                    className="group/btn btn-steel inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </button>
                )}

                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--steel-blue)] transition-colors"
                  >
                    <SocialIcon id="github" className="w-3.5 h-3.5" />
                    <span>View Source Code</span>
                  </a>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {project.live_url && (
                  <button
                    type="button"
                    onClick={() => onViewDetails(project)}
                    className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--steel-blue)] cursor-pointer"
                  >
                    Details
                  </button>
                )}

                {isAdmin && !project.isStaticFallback && (
                  <>
                    <button
                      type="button"
                      onClick={() => onToggleStatus(project)}
                      title={project.status === 'published' ? 'Unpublish (move to draft)' : 'Publish project'}
                      aria-label={project.status === 'published' ? 'Unpublish project' : 'Publish project'}
                      className="p-2 rounded-xl border border-[var(--border-subtle)] text-[var(--accent-deep)] hover:border-[var(--steel-blue)] cursor-pointer"
                    >
                      {project.status === 'published' ? (
                        <Eye className="w-3.5 h-3.5" />
                      ) : (
                        <EyeOff className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onEdit(project)}
                      aria-label={`Edit ${project.title}`}
                      className="p-2 rounded-xl border border-[var(--border-subtle)] text-[var(--accent-deep)] hover:border-[var(--steel-blue)] cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(project)}
                      aria-label={`Delete ${project.title}`}
                      className="p-2 rounded-xl border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--steel-blue)] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function ProjectsSection() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [staticMode, setStaticMode] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [viewingProject, setViewingProject] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState('');

  const isAdmin = currentUser?.role === 'admin';

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  }, []);

  useEffect(() => {
    let active = true;
    fetchCurrentUser()
      .then((res) => {
        if (active) setCurrentUser(res.user);
      })
      .catch(() => {
        if (active) setCurrentUser(null);
      });
    return () => {
      active = false;
    };
  }, []);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchProjects();
      setProjects(data.projects || []);
      setStaticMode(false);
    } catch {
      // Graceful static fallback when backend is offline
      setProjects(siteConfig.projects.map(normalizeStaticProject));
      setStaticMode(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects, currentUser]);

  // Support accessible per-project share URL: /?project=slug#projects
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('project');
    if (!slug) return;
    fetchProjectBySlug(slug)
      .then((res) => {
        if (res.project) setViewingProject(res.project);
      })
      .catch(() => {
        // Ignore if slug not found
      });
  }, []);

  const handleToggleStatus = async (project) => {
    const nextStatus = project.status === 'published' ? 'draft' : 'published';
    try {
      await toggleProjectStatus(project.project_id, nextStatus);
      showToast(nextStatus === 'published' ? 'Project published publicly.' : 'Project moved to drafts.');
      loadProjects();
      if (viewingProject?.project_id === project.project_id) {
        setViewingProject((prev) => (prev ? { ...prev, status: nextStatus } : null));
      }
    } catch (err) {
      showToast(err.message || 'Could not update project status.');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteProject(deleteTarget.project_id);
      setDeleteTarget(null);
      setViewingProject(null);
      showToast('Project and associated files deleted.');
      loadProjects();
    } catch (err) {
      showToast(err.message || 'Could not delete project.');
    } finally {
      setDeleting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutAdmin();
    } catch {
      // ignore
    }
    setCurrentUser(null);
    showToast('Signed out.');
  };

  return (
    <section
      id="projects"
      className="section-elevated py-24 lg:py-28 relative border-y border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-4">
          <SectionHeader
            eyebrow="05 · Featured Projects"
            title="Purpose-Built Digital Systems"
            description="Explore published academic, personal, and professional software projects — complete with live previews, source code repositories, and downloadable archives."
          />

          {!staticMode && (
            <div className="flex flex-wrap items-center gap-2.5 lg:mb-14">
              {isAdmin ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProject(null);
                      setFormOpen(true);
                    }}
                    className="btn-steel inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Project</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl navy-card text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5 text-[var(--accent-deep)]" />
                    <span>Sign Out</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setLoginOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl navy-card navy-card-interactive text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5 text-[var(--steel-blue)]" />
                  <span>Manage Projects</span>
                </button>
              )}
            </div>
          )}
        </div>

        {toast && (
          <div
            role="status"
            className="mb-6 px-4 py-3 rounded-2xl bg-[#101C2C] text-[#F4F6F8] border border-[#8FA8C3]/40 text-sm font-medium shadow-md"
          >
            {toast}
          </div>
        )}

        {loading ? (
          <div className="grid lg:grid-cols-2 gap-8">
            {[1, 2].map((n) => (
              <div key={n} className="navy-card rounded-3xl h-96 animate-pulse bg-[var(--bg-primary)]" />
            ))}
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <ProjectCard
                key={project.project_id}
                project={project}
                idx={idx}
                isAdmin={isAdmin}
                onViewDetails={setViewingProject}
                onEdit={(p) => {
                  setViewingProject(null);
                  setEditingProject(p);
                  setFormOpen(true);
                }}
                onDelete={setDeleteTarget}
                onToggleStatus={handleToggleStatus}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      <ProjectDetailsModal
        project={viewingProject}
        isAdmin={isAdmin}
        onClose={() => setViewingProject(null)}
        onEdit={(p) => {
          setViewingProject(null);
          setEditingProject(p);
          setFormOpen(true);
        }}
        onDelete={setDeleteTarget}
        onToggleStatus={handleToggleStatus}
      />

      <ProjectFormModal
        open={formOpen}
        editingProject={editingProject}
        onClose={() => setFormOpen(false)}
        onSaved={(_proj, isEdit) => {
          showToast(isEdit ? 'Project updated!' : 'Project saved to MySQL!');
          loadProjects();
        }}
      />

      <AdminLoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onAuthenticated={(user) => {
          setCurrentUser(user);
          showToast(`Signed in as ${user.username}.`);
        }}
      />

      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#101C2C]/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-[var(--surface-card)] border border-[var(--border-subtle)] p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
              Delete Project?
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              This will permanently remove{' '}
              <strong className="text-[var(--text-primary)]">{deleteTarget.title}</strong> and its
              uploaded thumbnail, screenshots, documents, and ZIP source files from MySQL and server
              storage.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl border border-[var(--border-subtle)] text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="px-5 py-2 rounded-xl bg-[#101C2C] text-[#F4F6F8] hover:bg-[#1C3048] text-sm font-semibold disabled:opacity-60 cursor-pointer"
              >
                {deleting ? 'Deleting...' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
