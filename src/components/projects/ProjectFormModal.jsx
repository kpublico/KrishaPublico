import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  FileArchive,
  FileText,
  ImagePlus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { createProject, updateProject } from '../../api/projectsApi';

const MAX_BYTES = 50 * 1024 * 1024;
const ALLOWED_IMAGE_EXT = ['jpg', 'jpeg', 'png', 'webp'];
const ALLOWED_DOC_EXT = ['pdf', 'doc', 'docx', 'ppt', 'pptx'];

function getExt(name) {
  const parts = String(name || '').toLowerCase().split('.');
  return parts.length > 1 ? parts.pop() : '';
}

export function ProjectFormModal({ open, editingProject, onClose, onSaved }) {
  const isEdit = Boolean(editingProject);

  const [title, setTitle] = useState('');
  const [fullTitle, setFullTitle] = useState('');
  const [category, setCategory] = useState('Web Application');
  const [technologies, setTechnologies] = useState('');
  const [impactContext, setImpactContext] = useState('');
  const [description, setDescription] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [status, setStatus] = useState('published');
  const [isFeatured, setIsFeatured] = useState(false);

  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState('');
  const [selectedImages, setSelectedImages] = useState([]);
  const [selectedDocs, setSelectedDocs] = useState([]);
  const [selectedArchives, setSelectedArchives] = useState([]);
  const [existingFiles, setExistingFiles] = useState([]);
  const [removeFileIds, setRemoveFileIds] = useState([]);

  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    setError('');
    setThumbnailFile(null);
    setSelectedImages([]);
    setSelectedDocs([]);
    setSelectedArchives([]);
    setRemoveFileIds([]);

    if (editingProject) {
      setTitle(editingProject.title || '');
      setFullTitle(editingProject.full_title || '');
      setCategory(editingProject.category || 'Web Application');
      setTechnologies(editingProject.technologies || '');
      setImpactContext(editingProject.impact_context || '');
      setDescription(editingProject.description || '');
      setLiveUrl(editingProject.live_url || '');
      setGithubUrl(editingProject.github_url || '');
      setStatus(editingProject.status === 'draft' ? 'draft' : 'published');
      setIsFeatured(Boolean(editingProject.is_featured));
      setThumbnailPreview(editingProject.thumbnail_path || '');
      setExistingFiles(editingProject.files || []);
    } else {
      setTitle('');
      setFullTitle('');
      setCategory('Web Application');
      setTechnologies('');
      setImpactContext('');
      setDescription('');
      setLiveUrl('');
      setGithubUrl('');
      setStatus('published');
      setIsFeatured(false);
      setThumbnailPreview('');
      setExistingFiles([]);
    }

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
  }, [open, editingProject, onClose]);

  if (!open) return null;

  const handleThumbPick = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!ALLOWED_IMAGE_EXT.includes(getExt(file.name))) {
      setError('Thumbnail must be JPG, JPEG, PNG, or WEBP.');
      return;
    }
    setError('');
    setThumbnailFile(file);
    setThumbnailPreview(URL.createObjectURL(file));
  };

  const handleImagesPick = (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    const valid = files.filter((f) => ALLOWED_IMAGE_EXT.includes(getExt(f.name)) && f.size <= MAX_BYTES);
    setSelectedImages((prev) => [...prev, ...valid.map((file) => ({ file, preview: URL.createObjectURL(file) }))].slice(0, 8));
  };

  const handleDocsPick = (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    const valid = files.filter((f) => ALLOWED_DOC_EXT.includes(getExt(f.name)) && f.size <= MAX_BYTES);
    setSelectedDocs((prev) => [...prev, ...valid].slice(0, 6));
  };

  const handleArchivesPick = (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    const valid = [];
    for (const f of files) {
      if (getExt(f.name) !== 'zip') {
        setError(`"${f.name}" must be a .ZIP source code archive.`);
        continue;
      }
      if (f.size > MAX_BYTES) {
        setError(`"${f.name}" exceeds the 50 MB ZIP limit.`);
        continue;
      }
      valid.push(f);
    }
    setSelectedArchives((prev) => [...prev, ...valid].slice(0, 2));
  };

  const toggleRemoveExisting = (fileId) => {
    setRemoveFileIds((prev) =>
      prev.includes(fileId) ? prev.filter((id) => id !== fileId) : [...prev, fileId]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim() || !category.trim() || !technologies.trim()) {
      setError('Project title, category, and technologies are required.');
      return;
    }

    const formData = new FormData();
    formData.append('title', title.trim());
    formData.append('full_title', fullTitle.trim());
    formData.append('category', category.trim());
    formData.append('technologies', technologies.trim());
    formData.append('impact_context', impactContext.trim());
    formData.append('description', description.trim());
    formData.append('live_url', liveUrl.trim());
    formData.append('github_url', githubUrl.trim());
    formData.append('status', status);
    formData.append('is_featured', isFeatured ? '1' : '0');

    if (thumbnailFile) formData.append('thumbnail', thumbnailFile);
    selectedImages.forEach((item) => formData.append('images', item.file));
    selectedDocs.forEach((file) => formData.append('documents', file));
    selectedArchives.forEach((file) => formData.append('archives', file));

    if (isEdit && removeFileIds.length > 0) {
      formData.append('remove_file_ids', JSON.stringify(removeFileIds));
    }

    setSaving(true);
    try {
      const result = isEdit
        ? await updateProject(editingProject.project_id, formData)
        : await createProject(formData);
      onSaved(result.project, isEdit);
      onClose();
    } catch (err) {
      setError(err.message || 'Unable to save project.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#101C2C]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-form-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[92dvh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-[var(--surface-card)] border border-[var(--border-subtle)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 px-6 sm:px-8 py-5 bg-[var(--surface-card)] border-b border-[var(--border-subtle)]">
          <div>
            <p className="font-ui text-[11px] uppercase tracking-[0.2em] text-[var(--accent-deep)] font-semibold">
              Admin Project Publishing
            </p>
            <h3 id="project-form-title" className="font-display text-2xl font-bold text-[var(--text-primary)] mt-0.5">
              {isEdit ? 'Edit Project' : 'Upload & Publish New Project'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project form"
            className="p-2 rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
          {error && (
            <div className="flex items-start gap-2.5 p-4 rounded-2xl bg-[var(--accent-soft)] border border-[var(--steel-blue)] text-sm text-[var(--text-primary)]">
              <AlertCircle className="w-4 h-4 text-[var(--deep-slate)] shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="proj-title" className="block text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold mb-1.5">
                Project Title *
              </label>
              <input
                id="proj-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., MannalonApp"
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)]"
              />
            </div>

            <div>
              <label htmlFor="proj-category" className="block text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold mb-1.5">
                Category *
              </label>
              <input
                id="proj-category"
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g., Web Application, Mobile App"
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="proj-full-title" className="block text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold mb-1.5">
              Subtitle / Full Title (Optional)
            </label>
            <input
              id="proj-full-title"
              type="text"
              value={fullTitle}
              onChange={(e) => setFullTitle(e.target.value)}
              placeholder="Optional extended project title"
              className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)]"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="proj-tech" className="block text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold mb-1.5">
                Technologies Used * (comma-separated)
              </label>
              <input
                id="proj-tech"
                type="text"
                value={technologies}
                onChange={(e) => setTechnologies(e.target.value)}
                placeholder="React, Laravel, MySQL, Flutter"
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)]"
              />
            </div>

            <div>
              <label htmlFor="proj-impact" className="block text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold mb-1.5">
                Impact / Context (Optional)
              </label>
              <input
                id="proj-impact"
                type="text"
                value={impactContext}
                onChange={(e) => setImpactContext(e.target.value)}
                placeholder="e.g., Supporting rice farmers in Aparri"
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)]"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label htmlFor="proj-desc" className="block text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                Description (Optional)
              </label>
              {description && (
                <button
                  type="button"
                  onClick={() => setDescription('')}
                  className="inline-flex items-center gap-1 text-[11px] font-ui font-semibold text-[var(--accent-deep)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Clear</span>
                </button>
              )}
            </div>
            <textarea
              id="proj-desc"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the problem solved, key features, and architecture..."
              className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)] resize-y"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="proj-live" className="block text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold mb-1.5">
                Live Deployed URL (Optional)
              </label>
              <input
                id="proj-live"
                type="url"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                placeholder="https://your-project.vercel.app"
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)]"
              />
            </div>

            <div>
              <label htmlFor="proj-github" className="block text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold mb-1.5">
                GitHub Repository URL (Optional)
              </label>
              <input
                id="proj-github"
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/kpublico/..."
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)]"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 items-center">
            <div>
              <label htmlFor="proj-status" className="block text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold mb-1.5">
                Visibility Status
              </label>
              <select
                id="proj-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)]"
              >
                <option value="published">Published (Visible publicly)</option>
                <option value="draft">Draft (Admin only)</option>
              </select>
            </div>

            <label className="flex items-center gap-2.5 pt-5 text-sm font-medium text-[var(--text-primary)] cursor-pointer">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="w-4 h-4 accent-[#8FA8C3]"
              />
              <span>Pin as Featured Project</span>
            </label>
          </div>

          {/* Thumbnail */}
          <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                Project Thumbnail (JPG, PNG, WEBP)
              </p>
              <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--accent-soft)] border border-[var(--border-subtle)] hover:border-[var(--steel-blue)] text-xs font-semibold text-[var(--text-primary)] cursor-pointer">
                <ImagePlus className="w-4 h-4 text-[var(--accent-deep)]" />
                <span>{thumbnailPreview ? 'Replace Thumbnail' : 'Upload Thumbnail'}</span>
                <input type="file" accept=".jpg,.jpeg,.png,.webp" onChange={handleThumbPick} className="hidden" />
              </label>
            </div>
            {thumbnailPreview && (
              <img
                src={thumbnailPreview}
                alt="Thumbnail preview"
                className="w-48 aspect-[16/10] rounded-xl object-cover border border-[var(--border-subtle)]"
              />
            )}
          </div>

          {/* Existing Files */}
          {isEdit && existingFiles.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
              <p className="text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                Existing Attachments
              </p>
              <div className="grid sm:grid-cols-2 gap-2">
                {existingFiles.map((f) => {
                  const marked = removeFileIds.includes(f.file_id);
                  return (
                    <div
                      key={f.file_id}
                      className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border text-xs bg-[var(--bg-primary)] ${
                        marked ? 'opacity-45 line-through' : 'border-[var(--border-subtle)]'
                      }`}
                    >
                      <span className="truncate font-medium text-[var(--text-primary)]">{f.file_name}</span>
                      <button
                        type="button"
                        onClick={() => toggleRemoveExisting(f.file_id)}
                        className="px-2 py-1 rounded-lg border border-[var(--border-subtle)] text-[11px] font-semibold cursor-pointer shrink-0"
                      >
                        {marked ? 'Undo' : 'Remove'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Extra Screenshots, Documents, ZIP Archives */}
          <div className="grid sm:grid-cols-3 gap-3 pt-2 border-t border-[var(--border-subtle)]">
            <label className="flex flex-col items-center justify-center gap-1.5 p-4 rounded-2xl border border-dashed border-[var(--border-subtle)] hover:border-[var(--steel-blue)] bg-[var(--bg-primary)] text-center cursor-pointer">
              <ImagePlus className="w-5 h-5 text-[var(--steel-blue)]" />
              <span className="text-xs font-semibold text-[var(--text-primary)]">Add Screenshots</span>
              <span className="text-[10px] text-[var(--text-muted)]">{selectedImages.length} selected</span>
              <input type="file" multiple accept=".jpg,.jpeg,.png,.webp" onChange={handleImagesPick} className="hidden" />
            </label>

            <label className="flex flex-col items-center justify-center gap-1.5 p-4 rounded-2xl border border-dashed border-[var(--border-subtle)] hover:border-[var(--steel-blue)] bg-[var(--bg-primary)] text-center cursor-pointer">
              <Upload className="w-5 h-5 text-[var(--steel-blue)]" />
              <span className="text-xs font-semibold text-[var(--text-primary)]">Add Documents</span>
              <span className="text-[10px] text-[var(--text-muted)]">PDF/DOCX/PPTX ({selectedDocs.length})</span>
              <input type="file" multiple accept=".pdf,.doc,.docx,.ppt,.pptx" onChange={handleDocsPick} className="hidden" />
            </label>

            <label className="flex flex-col items-center justify-center gap-1.5 p-4 rounded-2xl border border-dashed border-[var(--border-subtle)] hover:border-[var(--steel-blue)] bg-[var(--bg-primary)] text-center cursor-pointer">
              <FileArchive className="w-5 h-5 text-[var(--steel-blue)]" />
              <span className="text-xs font-semibold text-[var(--text-primary)]">Source Code .ZIP</span>
              <span className="text-[10px] text-[var(--text-muted)]">Max 50 MB ({selectedArchives.length})</span>
              <input type="file" multiple accept=".zip" onChange={handleArchivesPick} className="hidden" />
            </label>
          </div>

          {(selectedDocs.length > 0 || selectedArchives.length > 0) && (
            <div className="space-y-1.5">
              {selectedArchives.map((f, i) => (
                <div key={`${f.name}-${i}`} className="flex items-center justify-between px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-xs">
                  <span className="inline-flex items-center gap-2 truncate"><FileArchive className="w-4 h-4 text-[var(--steel-blue)]" />{f.name}</span>
                  <button type="button" onClick={() => setSelectedArchives((p) => p.filter((_, idx) => idx !== i))} className="cursor-pointer"><X className="w-3.5 h-3.5" /></button>
                </div>
              ))}
              {selectedDocs.map((f, i) => (
                <div key={`${f.name}-${i}`} className="flex items-center justify-between px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-xs">
                  <span className="inline-flex items-center gap-2 truncate"><FileText className="w-4 h-4 text-[var(--steel-blue)]" />{f.name}</span>
                  <button type="button" onClick={() => setSelectedDocs((p) => p.filter((_, idx) => idx !== i))} className="cursor-pointer"><X className="w-3.5 h-3.5" /></button>
                </div>
              ))}
            </div>
          )}

          <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-[var(--border-subtle)] text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="btn-steel px-6 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-60 cursor-pointer"
            >
              {saving ? 'Saving...' : isEdit ? 'Save Changes' : status === 'draft' ? 'Save Draft' : 'Publish Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
