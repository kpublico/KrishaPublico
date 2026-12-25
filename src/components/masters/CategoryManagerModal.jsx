import React, { useEffect, useState } from 'react';
import { AlertCircle, Check, FolderPlus, Pencil, Trash2, X } from 'lucide-react';
import { createCategory, deleteCategory, updateCategory } from '../../api/mastersApi';

export function CategoryManagerModal({ open, categories, onClose, onChanged }) {
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  useEffect(() => {
    if (!open) return undefined;
    setError('');
    setConfirmDeleteId(null);
    setEditingId(null);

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
  }, [open, onClose]);

  if (!open) return null;

  const handleAdd = async (e) => {
    e.preventDefault();
    setError('');
    if (!newName.trim()) {
      setError('Please enter a category name.');
      return;
    }
    setBusy(true);
    try {
      await createCategory({ category_name: newName.trim(), description: newDesc.trim() });
      setNewName('');
      setNewDesc('');
      onChanged('Category added.');
    } catch (err) {
      setError(err.message || 'Could not add category.');
    } finally {
      setBusy(false);
    }
  };

  const startEdit = (cat) => {
    setError('');
    setConfirmDeleteId(null);
    setEditingId(cat.category_id);
    setEditName(cat.category_name || '');
    setEditDesc(cat.description || '');
  };

  const handleSaveEdit = async (id) => {
    setError('');
    if (!editName.trim()) {
      setError('Category name cannot be empty.');
      return;
    }
    setBusy(true);
    try {
      await updateCategory(id, { category_name: editName.trim(), description: editDesc.trim() });
      setEditingId(null);
      onChanged('Category updated.');
    } catch (err) {
      setError(err.message || 'Could not update category.');
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id) => {
    setError('');
    setBusy(true);
    try {
      await deleteCategory(id);
      setConfirmDeleteId(null);
      onChanged('Category removed.');
    } catch (err) {
      setError(err.message || 'Could not remove category.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#101C2C]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="category-manager-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-[var(--surface-card)] border border-[var(--border-subtle)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 px-4 sm:px-6 py-4 sm:py-5 bg-[var(--surface-card)] border-b border-[var(--border-subtle)]">
          <div>
            <p className="font-ui text-[11px] uppercase tracking-[0.2em] text-[var(--accent-deep)] font-semibold">
              Admin Management
            </p>
            <h3
              id="category-manager-title"
              className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] mt-0.5"
            >
              Manage Activity Categories
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close category manager"
            className="p-2 rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--steel-blue)] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-5 sm:space-y-6">
          {error && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[var(--accent-soft)] border border-[var(--steel-blue)] text-sm text-[var(--text-primary)]">
              <AlertCircle className="w-4 h-4 text-[var(--deep-slate)] shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Add new category */}
          <form onSubmit={handleAdd} className="space-y-3 p-4 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
            <p className="text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold flex items-center gap-1.5">
              <FolderPlus className="w-3.5 h-3.5 text-[var(--steel-blue)]" />
              Add New Category
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Category name (e.g., Case Studies)"
                maxLength={100}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)]"
              />
              <input
                type="text"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Short description (optional)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)]"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={busy}
                className="btn-steel px-4 py-2 rounded-xl text-xs font-semibold disabled:opacity-60 cursor-pointer"
              >
                Add Category
              </button>
            </div>
          </form>

          {/* Existing categories list */}
          <div className="space-y-2.5">
            <p className="text-xs font-ui uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
              Existing Categories ({categories.length})
            </p>
            <ul className="space-y-2">
              {categories.map((cat) => {
                const isEditing = editingId === cat.category_id;
                const isConfirming = confirmDeleteId === cat.category_id;
                return (
                  <li
                    key={cat.category_id}
                    className="p-3.5 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] space-y-2"
                  >
                    {isEditing ? (
                      <div className="space-y-2.5">
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          maxLength={100}
                          className="w-full px-3 py-2 rounded-xl bg-[var(--surface-card)] border border-[var(--steel-blue)] text-sm text-[var(--text-primary)] focus:outline-none"
                        />
                        <input
                          type="text"
                          value={editDesc}
                          onChange={(e) => setEditDesc(e.target.value)}
                          placeholder="Short description (optional)"
                          className="w-full px-3 py-2 rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] focus:outline-none"
                        />
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-secondary)] cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => handleSaveEdit(cat.category_id)}
                            className="btn-steel inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold disabled:opacity-60 cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            Save
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[var(--text-primary)]">
                            {cat.category_name}
                            <span className="ml-2 text-[11px] font-normal text-[var(--text-muted)]">
                              ({cat.activity_count || 0} published)
                            </span>
                          </p>
                          {cat.description && (
                            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                              {cat.description}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => startEdit(cat)}
                            aria-label={`Edit ${cat.category_name}`}
                            className="p-1.5 rounded-lg border border-[var(--border-subtle)] text-[var(--accent-deep)] hover:border-[var(--steel-blue)] cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          {isConfirming ? (
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => handleDelete(cat.category_id)}
                              className="px-2.5 py-1 rounded-lg bg-[#101C2C] text-[#F4F6F8] text-[11px] font-semibold cursor-pointer"
                            >
                              Confirm
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(cat.category_id)}
                              aria-label={`Delete ${cat.category_name}`}
                              className="p-1.5 rounded-lg border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--steel-blue)] cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
