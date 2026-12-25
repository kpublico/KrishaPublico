import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Eye,
  FileText,
  ImagePlus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { createActivity, updateActivity } from '../../api/mastersApi';

const ALLOWED_IMAGE_EXT = ['jpg', 'jpeg', 'png', 'webp'];
const ALLOWED_DOC_EXT = [
  'pdf',
  'doc',
  'docx',
  'ppt',
  'pptx',
  'xls',
  'xlsx',
  'csv',
  'txt',
  'rtf',
  'zip',
];
const MAX_BYTES = 10 * 1024 * 1024;

function getExt(name) {
  const parts = String(name || '').toLowerCase().split('.');
  return parts.length > 1 ? parts.pop() : '';
}

export function ActivityFormModal({
  open,
  categories,
  editingActivity,
  onClose,
  onSaved,
}) {
  const isEdit = Boolean(editingActivity);

  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [subjectName, setSubjectName] = useState('');
  const [activityDate, setActivityDate] = useState('');
  const [description, setDescription] = useState('');
  const [externalLink, setExternalLink] = useState('');
  const [tags, setTags] = useState('');
  const [sortOrder, setSortOrder] = useState('0');
  const [status, setStatus] = useState('published');

  const [selectedImages, setSelectedImages] = useState([]); // [{ file, previewUrl }]
  const [selectedDocs, setSelectedDocs] = useState([]); // [File]
  const [existingMedia, setExistingMedia] = useState([]);
  const [removeMediaIds, setRemoveMediaIds] = useState([]);

  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return undefined;

    setError('');
    setRemoveMediaIds([]);
    setSelectedImages([]);
    setSelectedDocs([]);

    if (editingActivity) {
      setTitle(editingActivity.title || '');
      setCategoryId(String(editingActivity.category_id || ''));
      setSubjectName(editingActivity.subject_name || '');
      setActivityDate(
        editingActivity.activity_date ? String(editingActivity.activity_date).slice(0, 10) : ''
      );
      setDescription(editingActivity.description || '');
      setExternalLink(editingActivity.external_link || '');
      setTags(editingActivity.tags || '');
      setSortOrder(String(editingActivity.sort_order ?? 0));
      setStatus(editingActivity.status === 'draft' ? 'draft' : 'published');
      setExistingMedia(editingActivity.media || []);
    } else {
      setTitle('');
      setCategoryId(categories[0] ? String(categories[0].category_id) : '');
      setSubjectName('');
      setActivityDate(new Date().toISOString().slice(0, 10));
      setDescription('');
      setExternalLink('');
      setTags('');
      setSortOrder('0');
      setStatus('published');
      setExistingMedia([]);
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
  }, [open, editingActivity, categories, onClose]);

  useEffect(() => {
    return () => {
      selectedImages.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    };
  }, [selectedImages]);

  if (!open) return null;

  const handleImagePick = (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    setError('');

    const valid = [];
    const existingKeys = new Set(selectedImages.map((i) => `${i.file.name}:${i.file.size}`));
    for (const file of files) {
      const ext = getExt(file.name);
      if (!ALLOWED_IMAGE_EXT.includes(ext)) {
        setError(`"${file.name}" is not a supported image. Use JPG, JPEG, PNG, or WEBP.`);
        continue;
      }
      if (file.size > MAX_BYTES) {
        setError(`"${file.name}" exceeds the 10 MB limit.`);
        continue;
      }
      const key = `${file.name}:${file.size}`;
      if (existingKeys.has(key)) {
        setError(`"${file.name}" is already selected.`);
        continue;
      }
      existingKeys.add(key);
      valid.push({ file, previewUrl: URL.createObjectURL(file) });
    }
    setSelectedImages((prev) => [...prev, ...valid].slice(0, 8));
  };

  const handleDocPick = (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    setError('');

    const valid = [];
    const existingKeys = new Set(selectedDocs.map((f) => `${f.name}:${f.size}`));
    for (const file of files) {
      const ext = getExt(file.name);
      if (!ALLOWED_DOC_EXT.includes(ext)) {
        setError(
          `"${file.name}" is not a supported document. Use PDF, DOC, DOCX, PPT, PPTX, XLS, XLSX, CSV, TXT, RTF, or ZIP.`
        );
        continue;
      }
      if (file.size > MAX_BYTES) {
        setError(`"${file.name}" exceeds the 10 MB limit.`);
        continue;
      }
      const key = `${file.name}:${file.size}`;
      if (existingKeys.has(key)) {
        setError(`"${file.name}" is already attached.`);
        continue;
      }
      existingKeys.add(key);
      valid.push(file);
    }
    setSelectedDocs((prev) => [...prev, ...valid].slice(0, 6));
  };

  const removeNewImage = (index) => {
    setSelectedImages((prev) => {
      const target = prev[index];
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, i) => i !== index);
    });
  };

  const removeNewDoc = (index) => {
    setSelectedDocs((prev) => prev.filter((_, i) => i !== index));
  };

  const toggleRemoveExisting = (mediaId) => {
    setRemoveMediaIds((prev) =>
      prev.includes(mediaId) ? prev.filter((id) => id !== mediaId) : [...prev, mediaId]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim() || !categoryId || !subjectName.trim() || !activityDate) {
      setError('Please complete all required fields: title, category, course, and date.');
      return;
    }

    const formData = new FormData();
    formData.append('title', title.trim());
    formData.append('category_id', categoryId);
    formData.append('subject_name', subjectName.trim());
    formData.append('activity_date', activityDate);
    formData.append('description', description.trim());
    formData.append('external_link', externalLink.trim());
    formData.append('tags', tags.trim());
    formData.append('sort_order', sortOrder || '0');
    formData.append('status', status);

    if (isEdit && removeMediaIds.length > 0) {
      formData.append('remove_media_ids', JSON.stringify(removeMediaIds));
    }

    selectedImages.forEach((item) => formData.append('images', item.file));
    selectedDocs.forEach((file) => formData.append('documents', file));

    setSaving(true);
    try {
      const result = isEdit
        ? await updateActivity(editingActivity.activity_id, formData)
        : await createActivity(formData);
      onSaved(result.activity, isEdit);
      onClose();
    } catch (err) {
      setError(err.message || 'Unable to save activity. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#101C2C]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="activity-form-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[92dvh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-[var(--surface-card)] border border-[var(--border-subtle)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-start justify-between gap-3 px-4 sm:px-8 py-4 sm:py-5 bg-[var(--surface-card)] border-b border-[var(--border-subtle)]">
          <div>
            <p className="font-ui text-[11px] uppercase tracking-[0.2em] text-[var(--accent-deep)] font-semibold">
              Admin Management Panel
            </p>
            <h3
              id="activity-form-title"
              className="font-display text-2xl font-bold text-[var(--text-primary)] mt-0.5"
            >
              {isEdit ? 'Edit Master’s Activity' : 'Add New Master’s Activity'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close form"
            className="p-2 rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--steel-blue)] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-8 space-y-4 sm:space-y-5">
          {error && (
            <div className="flex items-start gap-2.5 p-4 rounded-2xl bg-[var(--accent-soft)] border border-[var(--steel-blue)] text-sm text-[var(--text-primary)]">
              <AlertCircle className="w-4 h-4 text-[var(--deep-slate)] shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="act-title"
              className="block text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold mb-1.5"
            >
              Activity Title *
            </label>
            <input
              id="act-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Research Proposal Presentation"
              className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)] focus:ring-2 focus:ring-[var(--steel-blue)]/25"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="act-category"
                className="block text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold mb-1.5"
              >
                Category *
              </label>
              <select
                id="act-category"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)] focus:ring-2 focus:ring-[var(--steel-blue)]/25"
              >
                {categories.map((cat) => (
                  <option key={cat.category_id} value={cat.category_id}>
                    {cat.category_name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="act-date"
                className="block text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold mb-1.5"
              >
                Activity Date *
              </label>
              <input
                id="act-date"
                type="date"
                value={activityDate}
                onChange={(e) => setActivityDate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)] focus:ring-2 focus:ring-[var(--steel-blue)]/25"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="act-subject"
                className="block text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold mb-1.5"
              >
                Subject / Course Name *
              </label>
              <input
                id="act-subject"
                type="text"
                value={subjectName}
                onChange={(e) => setSubjectName(e.target.value)}
                placeholder="e.g., Advanced Database Systems"
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)] focus:ring-2 focus:ring-[var(--steel-blue)]/25"
              />
            </div>

            <div>
              <label
                htmlFor="act-status"
                className="block text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold mb-1.5"
              >
                Visibility Status
              </label>
              <select
                id="act-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)] focus:ring-2 focus:ring-[var(--steel-blue)]/25"
              >
                <option value="published">Published (Visible to public)</option>
                <option value="draft">Draft (Admin only)</option>
              </select>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label
                htmlFor="act-description"
                className="block text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold"
              >
                Description (Optional)
              </label>
              {description && (
                <button
                  type="button"
                  onClick={() => setDescription('')}
                  className="inline-flex items-center gap-1 text-[11px] font-ui font-semibold text-[var(--accent-deep)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Clear description</span>
                </button>
              )}
            </div>
            <textarea
              id="act-description"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Summarize objectives, outputs, reflections, and key takeaways..."
              className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)] focus:ring-2 focus:ring-[var(--steel-blue)]/25 resize-y"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="act-tags"
                className="block text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold mb-1.5"
              >
                Optional Tags (comma-separated)
              </label>
              <input
                id="act-tags"
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="e.g., MSIT, Research, Database"
                maxLength={255}
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)] focus:ring-2 focus:ring-[var(--steel-blue)]/25"
              />
            </div>

            <div>
              <label
                htmlFor="act-sort-order"
                className="block text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold mb-1.5"
              >
                Custom Display Order
              </label>
              <input
                id="act-sort-order"
                type="number"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                placeholder="0"
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)] focus:ring-2 focus:ring-[var(--steel-blue)]/25"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="act-link"
              className="block text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold mb-1.5"
            >
              Optional External Link
            </label>
            <input
              id="act-link"
              type="url"
              value={externalLink}
              onChange={(e) => setExternalLink(e.target.value)}
              placeholder="https://drive.google.com/... or https://github.com/..."
              className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)] focus:ring-2 focus:ring-[var(--steel-blue)]/25"
            />
          </div>

          {/* Existing Media (when editing) */}
          {isEdit && existingMedia.length > 0 && (
            <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
              <p className="text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                Existing Attachments (Click Remove to delete on save)
              </p>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {existingMedia.map((media) => {
                  const marked = removeMediaIds.includes(media.media_id);
                  return (
                    <div
                      key={media.media_id}
                      className={`flex items-center justify-between gap-2.5 p-2.5 rounded-xl border text-xs ${
                        marked
                          ? 'opacity-50 line-through bg-[var(--bg-primary)] border-[var(--silver-mist)]'
                          : 'bg-[var(--bg-primary)] border-[var(--border-subtle)]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {media.media_type === 'image' ? (
                          <img
                            src={media.file_path}
                            alt={media.file_name}
                            className="w-10 h-10 rounded-lg object-cover shrink-0"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-[var(--accent-soft)] flex items-center justify-center text-[var(--accent-deep)] shrink-0">
                            <FileText className="w-4 h-4" />
                          </div>
                        )}
                        <span className="truncate font-medium text-[var(--text-primary)]">
                          {media.file_name}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleRemoveExisting(media.media_id)}
                        className="px-2.5 py-1 rounded-lg border border-[var(--border-subtle)] hover:border-[var(--steel-blue)] text-[11px] font-semibold cursor-pointer shrink-0"
                      >
                        {marked ? 'Undo' : 'Remove'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Upload Images */}
          <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                Upload Photos (JPG, JPEG, PNG, WEBP · max 10 MB each)
              </p>
              <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--accent-soft)] border border-[var(--border-subtle)] hover:border-[var(--steel-blue)] text-xs font-semibold text-[var(--text-primary)] cursor-pointer">
                <ImagePlus className="w-4 h-4 text-[var(--accent-deep)]" />
                <span>Add Images</span>
                <input
                  type="file"
                  multiple
                  accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                  onChange={handleImagePick}
                  className="hidden"
                />
              </label>
            </div>

            {selectedImages.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {selectedImages.map((item, idx) => (
                  <div
                    key={item.previewUrl}
                    className="relative group rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-primary)] aspect-square"
                  >
                    <img
                      src={item.previewUrl}
                      alt={item.file.name}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeNewImage(idx)}
                      aria-label={`Remove ${item.file.name}`}
                      className="absolute top-1.5 right-1.5 p-1.5 rounded-lg bg-[#101C2C]/85 text-[#F4F6F8] hover:bg-[#8FA8C3] hover:text-[#101C2C] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Upload Documents */}
          <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                Attach Documents (PDF, DOC, DOCX, PPT, PPTX, XLS, XLSX, CSV, TXT, RTF, ZIP · max 10 MB)
              </p>
              <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--accent-soft)] border border-[var(--border-subtle)] hover:border-[var(--steel-blue)] text-xs font-semibold text-[var(--text-primary)] cursor-pointer">
                <Upload className="w-4 h-4 text-[var(--accent-deep)]" />
                <span>Add Documents</span>
                <input
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.csv,.txt,.rtf,.zip"
                  onChange={handleDocPick}
                  className="hidden"
                />
              </label>
            </div>

            {selectedDocs.length > 0 && (
              <ul className="space-y-2">
                {selectedDocs.map((file, idx) => (
                  <li
                    key={`${file.name}-${idx}`}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FileText className="w-4 h-4 text-[var(--steel-blue)] shrink-0" />
                      <span className="truncate font-medium text-[var(--text-primary)]">
                        {file.name}
                      </span>
                      <span className="uppercase text-[10px] text-[var(--text-muted)] shrink-0">
                        {getExt(file.name)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {getExt(file.name) === 'pdf' && (
                        <button
                          type="button"
                          onClick={() => {
                            const url = URL.createObjectURL(file);
                            window.open(url, '_blank', 'noopener,noreferrer');
                          }}
                          aria-label={`Preview ${file.name}`}
                          title="Preview PDF"
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-[var(--border-subtle)] text-[var(--accent-deep)] hover:border-[var(--steel-blue)] text-[11px] font-semibold cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Preview</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => removeNewDoc(idx)}
                        aria-label={`Remove ${file.name}`}
                        className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Submit */}
          <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-end gap-2.5 sm:gap-3">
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
              {saving ? 'Saving...' : isEdit ? 'Save Changes' : 'Publish Activity'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
