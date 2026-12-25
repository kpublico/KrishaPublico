import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Database,
  ExternalLink,
  FileText,
  FolderCog,
  GraduationCap,
  Image as ImageIcon,
  Lock,
  LogOut,
  Pencil,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import {
  deleteActivity,
  fetchActivities,
  fetchCategories,
  fetchCurrentUser,
  logoutAdmin,
} from '../api/mastersApi';
import { SectionHeader } from './SectionHeader';
import { Reveal } from './Reveal';
import { ActivityDetailModal } from './masters/ActivityDetailModal';
import { AdminLoginModal } from './masters/AdminLoginModal';
import { ActivityFormModal } from './masters/ActivityFormModal';
import { CategoryManagerModal } from './masters/CategoryManagerModal';

function formatShortDate(dateStr) {
  if (!dateStr) return '—';
  const ymd = String(dateStr).slice(0, 10);
  const parsed = new Date(`${ymd}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function MastersActivitiesSection() {
  const [categories, setCategories] = useState([]);
  const [activities, setActivities] = useState([]);
  const [years, setYears] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [staticMode, setStaticMode] = useState(false);
  const [snapshotActivities, setSnapshotActivities] = useState([]);
  const [apiOffline, setApiOffline] = useState(false);

  // Filters
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [sortOrder, setSortOrder] = useState('newest');

  // Auth & Modals
  const [currentUser, setCurrentUser] = useState(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [categoryManagerOpen, setCategoryManagerOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState(null);
  const [viewingActivity, setViewingActivity] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState('');

  const isAdmin = currentUser?.role === 'admin';

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  }, []);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), 260);
    return () => clearTimeout(timer);
  }, [search]);

  // Load auth session & categories once
  useEffect(() => {
    let active = true;
    fetchCurrentUser()
      .then((res) => {
        if (active) setCurrentUser(res.user);
      })
      .catch(() => {
        if (active) setCurrentUser(null);
      });

    fetchCategories()
      .then((res) => {
        if (active) setCategories(res.categories || []);
      })
      .catch(() => {
        // Handled by activities fetch offline state
      });

    return () => {
      active = false;
    };
  }, []);

  const loadActivities = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchActivities({
        search: debouncedSearch,
        category_id: selectedCategory,
        subject: selectedSubject,
        year: selectedYear,
        status: isAdmin ? selectedStatus : undefined,
        sort: sortOrder,
      });
      setActivities(data.activities || []);
      setYears(data.years || []);
      setSubjects(data.subjects || []);
      setStaticMode(false);
      setApiOffline(false);
    } catch {
      // Static fallback (e.g., GitHub Pages) using exported snapshot
      try {
        let baseActivities = snapshotActivities;
        if (baseActivities.length === 0) {
          const snapRes = await fetch('./data/masters-snapshot.json');
          if (!snapRes.ok) throw new Error('No snapshot');
          const snap = await snapRes.json();
          baseActivities = snap.activities || [];
          setSnapshotActivities(baseActivities);
          setCategories(snap.categories || []);
          setYears(snap.years || []);
          setSubjects(
            Array.from(new Set(baseActivities.map((a) => a.subject_name).filter(Boolean))).sort()
          );
        }

        const q = debouncedSearch.toLowerCase();
        const filtered = baseActivities
          .filter((a) => {
            if (selectedCategory !== 'all' && String(a.category_id) !== String(selectedCategory)) {
              return false;
            }
            if (selectedSubject !== 'all' && String(a.subject_name || '') !== selectedSubject) {
              return false;
            }
            if (selectedYear !== 'all' && String(a.activity_date || '').slice(0, 4) !== String(selectedYear)) {
              return false;
            }
            if (q) {
              const hay = `${a.title || ''} ${a.description || ''} ${a.subject_name || ''} ${a.category_name || ''} ${a.tags || ''}`.toLowerCase();
              return hay.includes(q);
            }
            return true;
          })
          .sort((a, b) => {
            if (sortOrder === 'custom') {
              const diff = (Number(a.sort_order) || 0) - (Number(b.sort_order) || 0);
              if (diff !== 0) return diff;
            }
            const cmp = String(a.activity_date || '').localeCompare(String(b.activity_date || ''));
            return sortOrder === 'oldest' ? cmp : -cmp;
          });

        setActivities(filtered);
        setStaticMode(true);
        setApiOffline(false);
      } catch {
        setApiOffline(true);
        setActivities([]);
      }
    } finally {
      setLoading(false);
    }
  }, [
    debouncedSearch,
    selectedCategory,
    selectedSubject,
    selectedYear,
    selectedStatus,
    sortOrder,
    isAdmin,
    snapshotActivities,
  ]);

  useEffect(() => {
    loadActivities();
  }, [loadActivities, currentUser]);

  const handleOpenAdd = () => {
    setEditingActivity(null);
    setFormOpen(true);
  };

  const handleOpenEdit = (activity) => {
    setViewingActivity(null);
    setEditingActivity(activity);
    setFormOpen(true);
  };

  const handleSaved = (_saved, isEdit) => {
    showToast(isEdit ? 'Activity updated successfully.' : 'New activity published!');
    loadActivities();
    fetchCategories()
      .then((res) => setCategories(res.categories || []))
      .catch(() => {});
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteActivity(deleteTarget.activity_id);
      setDeleteTarget(null);
      setViewingActivity(null);
      showToast('Activity and associated media deleted.');
      loadActivities();
      fetchCategories()
        .then((res) => setCategories(res.categories || []))
        .catch(() => {});
    } catch (err) {
      showToast(err.message || 'Could not delete activity.');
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
    showToast('Signed out from administrator session.');
  };

  return (
    <section
      id="masters-activities"
      className="section-cloud py-24 lg:py-28 relative border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Admin Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <SectionHeader
            eyebrow="06 · Master's Activities"
            title="My Master’s Journey"
            description="Documenting my academic experiences, learning activities, research, and milestones as a Master of Science in Information Technology student."
          />

          {!staticMode && (
            <div className="flex flex-wrap items-center gap-2.5 lg:mb-14">
              {isAdmin ? (
                <>
                  <button
                    type="button"
                    onClick={handleOpenAdd}
                    className="btn-steel inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Activity</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCategoryManagerOpen(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl navy-card text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--steel-blue)] cursor-pointer"
                  >
                    <FolderCog className="w-3.5 h-3.5 text-[var(--accent-deep)]" />
                    <span>Categories</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl navy-card text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--steel-blue)] cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5 text-[var(--accent-deep)]" />
                    <span>Sign Out ({currentUser.username})</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setLoginOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl navy-card navy-card-interactive text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5 text-[var(--steel-blue)]" />
                  <span>Admin Manage</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Toast Feedback */}
        {toast && (
          <div
            role="status"
            className="mb-6 px-4 py-3 rounded-2xl bg-[#101C2C] text-[#F4F6F8] border border-[#8FA8C3]/40 text-sm font-medium shadow-md"
          >
            {toast}
          </div>
        )}

        {/* Filter & Search Toolbar */}
        <div className="navy-card rounded-2xl p-4 sm:p-5 mb-8 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-3 sm:gap-3.5">
            {/* Search */}
            <div className={`${isAdmin ? 'sm:col-span-2 md:col-span-4' : 'sm:col-span-2 md:col-span-5'} relative`}>
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search title, course, tag, or description..."
                aria-label="Search Master's activities"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--steel-blue)] focus:ring-2 focus:ring-[var(--steel-blue)]/25"
              />
            </div>

            {/* Subject Filter */}
            <div className={isAdmin ? 'md:col-span-2' : 'md:col-span-3'}>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                aria-label="Filter by subject or course"
                className="w-full px-3 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)]"
              >
                <option value="all">All Subjects</option>
                {subjects.map((subj) => (
                  <option key={subj} value={subj}>
                    {subj}
                  </option>
                ))}
              </select>
            </div>

            {/* Year Filter */}
            <div className="md:col-span-2">
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                aria-label="Filter by year"
                className="w-full px-3 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)]"
              >
                <option value="all">All Years</option>
                {years.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter (Admin only) */}
            {isAdmin && (
              <div className="md:col-span-2">
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  aria-label="Filter by visibility status"
                  className="w-full px-3 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)]"
                >
                  <option value="all">All Status</option>
                  <option value="published">Published</option>
                  <option value="draft">Drafts</option>
                </select>
              </div>
            )}

            {/* Sort Order */}
            <div className="md:col-span-2">
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                aria-label="Sort activities"
                className="w-full px-3 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--steel-blue)]"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="custom">Custom Order</option>
              </select>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 pt-1" role="tablist" aria-label="Activity categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-ui font-semibold transition-all cursor-pointer ${
                selectedCategory === 'all'
                  ? 'btn-steel'
                  : 'bg-[var(--bg-primary)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:border-[var(--steel-blue)]'
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.category_id}
                type="button"
                role="tab"
                aria-selected={String(selectedCategory) === String(cat.category_id)}
                onClick={() => setSelectedCategory(String(cat.category_id))}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-ui font-semibold transition-all cursor-pointer ${
                  String(selectedCategory) === String(cat.category_id)
                    ? 'btn-steel'
                    : 'bg-[var(--bg-primary)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:border-[var(--steel-blue)]'
                }`}
              >
                {cat.category_name}
              </button>
            ))}
          </div>
        </div>

        {/* Backend / MySQL Offline Guidance */}
        {apiOffline ? (
          <div className="navy-card rounded-3xl p-8 sm:p-10 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[var(--accent-soft)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-deep)]">
              <Database className="w-6 h-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
              Connect Your MySQL Backend to View Activities
            </h3>
            <p className="text-sm text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
              The Master’s Activities archive is powered by <strong>MySQL</strong> (
              <code className="font-ui font-semibold text-[var(--text-primary)]">
                kap_portfolio_db
              </code>
              ) and the Express API in{' '}
              <code className="font-ui font-semibold text-[var(--text-primary)]">server/</code>.
              Import{' '}
              <code className="font-ui font-semibold text-[var(--text-primary)]">
                database/kap_portfolio_db.sql
              </code>{' '}
              in <strong>MySQL Workbench</strong>, configure{' '}
              <code className="font-ui font-semibold text-[var(--text-primary)]">server/.env</code>,
              run <code className="font-ui font-semibold">npm run seed</code>, and start the API
              with <code className="font-ui font-semibold">npm run dev</code> inside{' '}
              <code className="font-ui font-semibold">server/</code>.
            </p>
            <button
              type="button"
              onClick={loadActivities}
              className="btn-steel px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
            >
              Retry Connection
            </button>
          </div>
        ) : loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="navy-card rounded-3xl h-80 animate-pulse bg-[var(--bg-secondary)]"
              />
            ))}
          </div>
        ) : activities.length === 0 ? (
          <div className="navy-card rounded-3xl p-10 text-center space-y-3">
            <GraduationCap className="w-10 h-10 mx-auto text-[var(--steel-blue)]" />
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
              No Activities Found
            </h3>
            <p className="text-sm text-[var(--text-secondary)]">
              Try adjusting your search or category filter
              {isAdmin ? ', or click “Add New Activity” to publish your first entry.' : '.'}
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {activities.map((activity, idx) => {
              const images = (activity.media || []).filter((m) => m.media_type === 'image');
              const docs = (activity.media || []).filter((m) => m.media_type === 'document');
              const cover = images[0] || null;

              return (
                <Reveal key={activity.activity_id} variant="scale-in" delay={(idx % 6) * 65}>
                  <article className="group h-full navy-card navy-card-interactive rounded-3xl overflow-hidden flex flex-col">
                    {/* Thumbnail / Editorial Cover */}
                    <div className="relative aspect-[16/10] w-full bg-[#101C2C] overflow-hidden border-b border-[var(--border-subtle)]">
                      {cover ? (
                        <img
                          src={cover.file_path}
                          alt={activity.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#101C2C] to-[#1C3048] flex flex-col items-center justify-center p-6 text-center">
                          <GraduationCap className="w-9 h-9 text-[#8FA8C3] mb-2" />
                          <span className="text-[11px] font-ui uppercase tracking-[0.18em] text-[#C7D0DA]">
                            {activity.category_name}
                          </span>
                        </div>
                      )}

                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-ui font-semibold uppercase tracking-wider bg-[#F4F6F8] text-[#101C2C] border border-[#C7D0DA] truncate">
                          {activity.category_name}
                        </span>
                        {activity.status === 'draft' && (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-ui font-semibold uppercase bg-[#101C2C] text-[#F4F6F8] border border-[#8FA8C3]/40 shrink-0">
                            Draft
                          </span>
                        )}
                      </div>

                      {/* Media counts */}
                      {(images.length > 0 || docs.length > 0) && (
                        <div className="absolute bottom-2.5 right-3 flex items-center gap-2 text-[11px] font-ui text-[#F4F6F8] bg-[#101C2C]/80 px-2.5 py-1 rounded-full border border-[#8FA8C3]/30">
                          {images.length > 0 && (
                            <span className="inline-flex items-center gap-1">
                              <ImageIcon className="w-3 h-3 text-[#8FA8C3]" />
                              {images.length}
                            </span>
                          )}
                          {docs.length > 0 && (
                            <span className="inline-flex items-center gap-1">
                              <FileText className="w-3 h-3 text-[#8FA8C3]" />
                              {docs.length}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4 min-w-0">
                      <div className="space-y-2.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-ui text-[var(--text-muted)]">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-[var(--steel-blue)]" />
                            {formatShortDate(activity.activity_date)}
                          </span>
                          <span className="inline-flex items-center gap-1 truncate">
                            <BookOpen className="w-3.5 h-3.5 text-[var(--steel-blue)] shrink-0" />
                            <span className="truncate">{activity.subject_name}</span>
                          </span>
                        </div>

                        <h3 className="font-display text-lg font-bold text-[var(--text-primary)] leading-snug line-clamp-2 group-hover:text-[var(--deep-slate)] dark:group-hover:text-[var(--steel-blue)] transition-colors">
                          {activity.title}
                        </h3>

                        {activity.description && (
                          <p className="text-description text-sm text-[var(--text-secondary)] line-clamp-3">
                            {activity.description}
                          </p>
                        )}

                        {activity.tags && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {String(activity.tags)
                              .split(',')
                              .map((t) => t.trim())
                              .filter(Boolean)
                              .slice(0, 4)
                              .map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2 py-0.5 rounded-full text-[10px] font-ui font-medium bg-[var(--bg-primary)] text-[var(--text-muted)] border border-[var(--border-subtle)]"
                                >
                                  #{tag}
                                </span>
                              ))}
                          </div>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setViewingActivity(activity)}
                          className="group/btn btn-steel inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                        >
                          <span>View Details</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                        </button>

                        <div className="flex items-center gap-1.5">
                          {activity.external_link && (
                            <a
                              href={activity.external_link}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="Open external link"
                              className="p-2 rounded-xl border border-[var(--border-subtle)] text-[var(--accent-deep)] hover:border-[var(--steel-blue)] transition-colors"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                          {isAdmin && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleOpenEdit(activity)}
                                aria-label={`Edit ${activity.title}`}
                                className="p-2 rounded-xl border border-[var(--border-subtle)] text-[var(--accent-deep)] hover:border-[var(--steel-blue)] transition-colors cursor-pointer"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteTarget(activity)}
                                aria-label={`Delete ${activity.title}`}
                                className="p-2 rounded-xl border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--steel-blue)] transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>

      {/* Modals */}
      <ActivityDetailModal
        activity={viewingActivity}
        isAdmin={isAdmin}
        onClose={() => setViewingActivity(null)}
        onEdit={handleOpenEdit}
        onDelete={(act) => setDeleteTarget(act)}
      />

      <AdminLoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onAuthenticated={(user) => {
          setCurrentUser(user);
          showToast(`Signed in as ${user.username} (Administrator).`);
        }}
      />

      <ActivityFormModal
        open={formOpen}
        categories={categories}
        editingActivity={editingActivity}
        onClose={() => setFormOpen(false)}
        onSaved={handleSaved}
      />

      <CategoryManagerModal
        open={categoryManagerOpen}
        categories={categories}
        onClose={() => setCategoryManagerOpen(false)}
        onChanged={(msg) => {
          showToast(msg);
          fetchCategories()
            .then((res) => setCategories(res.categories || []))
            .catch(() => {});
          loadActivities();
        }}
      />

      {/* Delete Confirmation Modal */}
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
              Delete Activity?
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              This will permanently remove{' '}
              <strong className="text-[var(--text-primary)]">{deleteTarget.title}</strong> and its
              attached photos and documents from MySQL and server storage.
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
