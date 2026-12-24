import express from 'express';
import { pool } from '../config/db.js';
import { attachOptionalUser, requireAdmin } from '../middleware/auth.js';
import {
  removeFileIfExists,
  toPublicPath,
  uploadActivityMedia,
} from '../middleware/upload.js';

const router = express.Router();

function normalizeDate(value) {
  const raw = String(value || '').trim();
  if (!raw) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return raw;
  const year = parsed.getFullYear();
  const month = String(parsed.getMonth() + 1).padStart(2, '0');
  const day = String(parsed.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isValidUrlOrEmpty(value) {
  if (!value) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function handleUpload(req, res) {
  return new Promise((resolve, reject) => {
    uploadActivityMedia(req, res, (err) => {
      if (err) return reject(err);
      return resolve();
    });
  });
}

async function fetchMediaByActivityIds(activityIds) {
  if (!activityIds.length) return new Map();
  const placeholders = activityIds.map(() => '?').join(', ');
  const [rows] = await pool.execute(
    `SELECT media_id, activity_id, file_name, file_path, file_type, media_type, uploaded_at
     FROM activity_media
     WHERE activity_id IN (${placeholders})
     ORDER BY uploaded_at ASC, media_id ASC`,
    activityIds
  );

  const map = new Map();
  for (const row of rows) {
    if (!map.has(row.activity_id)) map.set(row.activity_id, []);
    map.get(row.activity_id).push(row);
  }
  return map;
}

// GET /api/activities — Search, filter by category/year, sort newest/oldest
router.get('/', attachOptionalUser, async (req, res, next) => {
  try {
    const isAdmin = req.user?.role === 'admin';
    const search = String(req.query.search || '').trim();
    const categoryId = req.query.category_id ? Number(req.query.category_id) : null;
    const subject = String(req.query.subject || '').trim();
    const year = req.query.year ? Number(req.query.year) : null;
    const sortRaw = String(req.query.sort || 'newest').toLowerCase();
    const orderBy =
      sortRaw === 'oldest'
        ? 'ORDER BY a.activity_date ASC, a.activity_id ASC'
        : sortRaw === 'custom'
          ? 'ORDER BY a.sort_order ASC, a.activity_date DESC, a.activity_id DESC'
          : 'ORDER BY a.activity_date DESC, a.activity_id DESC';

    const where = [];
    const params = [];

    if (!isAdmin) {
      where.push('a.status = ?');
      params.push('published');
    } else if (req.query.status === 'draft' || req.query.status === 'published') {
      where.push('a.status = ?');
      params.push(req.query.status);
    }

    if (categoryId && Number.isInteger(categoryId)) {
      where.push('a.category_id = ?');
      params.push(categoryId);
    }

    if (subject && subject.toLowerCase() !== 'all') {
      where.push('a.subject_name = ?');
      params.push(subject);
    }

    if (year && Number.isInteger(year)) {
      where.push('YEAR(a.activity_date) = ?');
      params.push(year);
    }

    if (search) {
      where.push(
        "(a.title LIKE ? OR a.description LIKE ? OR a.subject_name LIKE ? OR c.category_name LIKE ? OR COALESCE(a.tags, '') LIKE ?)"
      );
      const likeTerm = `%${search}%`;
      params.push(likeTerm, likeTerm, likeTerm, likeTerm, likeTerm);
    }

    const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';

    const [rows] = await pool.execute(
      `SELECT a.activity_id, a.category_id, c.category_name, a.user_id, u.username AS author_name,
              a.title, a.description, a.subject_name, a.activity_date, a.external_link, a.tags,
              a.status, a.sort_order, a.created_at, a.updated_at
       FROM activities a
       INNER JOIN activity_categories c ON c.category_id = a.category_id
       INNER JOIN users u ON u.user_id = a.user_id
       ${whereClause}
       ${orderBy}`,
      params
    );

    const mediaMap = await fetchMediaByActivityIds(rows.map((r) => r.activity_id));
    const activities = rows.map((row) => ({
      ...row,
      media: mediaMap.get(row.activity_id) || [],
    }));

    // Distinct years and subjects for filter dropdowns
    const [yearRows] = await pool.execute(
      `SELECT DISTINCT YEAR(activity_date) AS year
       FROM activities
       ${isAdmin ? '' : "WHERE status = 'published'"}
       ORDER BY year DESC`
    );

    const [subjectRows] = await pool.execute(
      `SELECT DISTINCT subject_name
       FROM activities
       ${isAdmin ? '' : "WHERE status = 'published'"}
       ORDER BY subject_name ASC`
    );

    return res.json({
      activities,
      years: yearRows.map((y) => y.year).filter(Boolean),
      subjects: subjectRows.map((s) => s.subject_name).filter(Boolean),
    });
  } catch (err) {
    return next(err);
  }
});

// GET /api/activities/:id — Single activity details
router.get('/:id', attachOptionalUser, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid activity ID.' });
    }

    const [rows] = await pool.execute(
      `SELECT a.activity_id, a.category_id, c.category_name, a.user_id, u.username AS author_name,
              a.title, a.description, a.subject_name, a.activity_date, a.external_link, a.tags,
              a.status, a.sort_order, a.created_at, a.updated_at
       FROM activities a
       INNER JOIN activity_categories c ON c.category_id = a.category_id
       INNER JOIN users u ON u.user_id = a.user_id
       WHERE a.activity_id = ?
       LIMIT 1`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Activity not found.' });
    }

    const activity = rows[0];
    if (activity.status !== 'published' && req.user?.role !== 'admin') {
      return res.status(404).json({ error: 'Activity not found.' });
    }

    const mediaMap = await fetchMediaByActivityIds([activity.activity_id]);
    return res.json({
      activity: {
        ...activity,
        media: mediaMap.get(activity.activity_id) || [],
      },
    });
  } catch (err) {
    return next(err);
  }
});

// POST /api/activities — Admin only (create + upload media)
router.post('/', requireAdmin, async (req, res, next) => {
  let uploadedFiles = [];
  try {
    await handleUpload(req, res);
    const images = req.files?.images || [];
    const documents = req.files?.documents || [];
    uploadedFiles = [...images, ...documents];

    const title = String(req.body?.title || '').trim();
    const description = String(req.body?.description || '').trim();
    const subjectName = String(req.body?.subject_name || '').trim();
    const activityDate = normalizeDate(req.body?.activity_date);
    const categoryId = Number(req.body?.category_id);
    const externalLink = String(req.body?.external_link || '').trim() || null;
    const tags = String(req.body?.tags || '').trim().slice(0, 255) || null;
    const sortOrder = Number.isFinite(Number(req.body?.sort_order))
      ? Math.trunc(Number(req.body.sort_order))
      : 0;
    const status = req.body?.status === 'draft' ? 'draft' : 'published';

    if (!title || !subjectName || !activityDate || !Number.isInteger(categoryId)) {
      uploadedFiles.forEach((f) => removeFileIfExists(toPublicPath(f)));
      return res.status(400).json({
        error: 'Title, category, subject/course, and activity date are required.',
      });
    }

    if (!isValidUrlOrEmpty(externalLink)) {
      uploadedFiles.forEach((f) => removeFileIfExists(toPublicPath(f)));
      return res.status(400).json({
        error: 'External link must start with http:// or https://.',
      });
    }

    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();

      const [result] = await conn.execute(
        `INSERT INTO activities
           (category_id, user_id, title, description, subject_name, activity_date, external_link, tags, status, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          categoryId,
          req.user.user_id,
          title,
          description,
          subjectName,
          activityDate,
          externalLink,
          tags,
          status,
          sortOrder,
        ]
      );

      const activityId = result.insertId;

      for (const file of images) {
        await conn.execute(
          `INSERT INTO activity_media (activity_id, file_name, file_path, file_type, media_type)
           VALUES (?, ?, ?, ?, 'image')`,
          [activityId, file.originalname, toPublicPath(file), file.mimetype || 'image/jpeg']
        );
      }

      for (const file of documents) {
        await conn.execute(
          `INSERT INTO activity_media (activity_id, file_name, file_path, file_type, media_type)
           VALUES (?, ?, ?, ?, 'document')`,
          [
            activityId,
            file.originalname,
            toPublicPath(file),
            file.mimetype || 'application/octet-stream',
          ]
        );
      }

      await conn.commit();

      const [rows] = await pool.execute(
        `SELECT a.*, c.category_name, u.username AS author_name
         FROM activities a
         INNER JOIN activity_categories c ON c.category_id = a.category_id
         INNER JOIN users u ON u.user_id = a.user_id
         WHERE a.activity_id = ? LIMIT 1`,
        [activityId]
      );
      const mediaMap = await fetchMediaByActivityIds([activityId]);

      return res.status(201).json({
        activity: {
          ...rows[0],
          media: mediaMap.get(activityId) || [],
        },
      });
    } catch (dbErr) {
      await conn.rollback();
      uploadedFiles.forEach((f) => removeFileIfExists(toPublicPath(f)));
      throw dbErr;
    } finally {
      conn.release();
    }
  } catch (err) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'Uploaded file exceeds the maximum allowed size.' });
    }
    if (err.message?.includes('Only JPG') || err.message?.includes('Only PDF')) {
      return res.status(400).json({ error: err.message });
    }
    return next(err);
  }
});

// PUT /api/activities/:id — Admin only (update metadata, add/remove media)
router.put('/:id', requireAdmin, async (req, res, next) => {
  let uploadedFiles = [];
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid activity ID.' });
    }

    await handleUpload(req, res);
    const images = req.files?.images || [];
    const documents = req.files?.documents || [];
    uploadedFiles = [...images, ...documents];

    const title = String(req.body?.title || '').trim();
    const description = String(req.body?.description || '').trim();
    const subjectName = String(req.body?.subject_name || '').trim();
    const activityDate = normalizeDate(req.body?.activity_date);
    const categoryId = Number(req.body?.category_id);
    const externalLink = String(req.body?.external_link || '').trim() || null;
    const tags = String(req.body?.tags || '').trim().slice(0, 255) || null;
    const sortOrder = Number.isFinite(Number(req.body?.sort_order))
      ? Math.trunc(Number(req.body.sort_order))
      : 0;
    const status = req.body?.status === 'draft' ? 'draft' : 'published';

    let removeMediaIds = [];
    if (req.body?.remove_media_ids) {
      try {
        const parsed = JSON.parse(req.body.remove_media_ids);
        if (Array.isArray(parsed)) {
          removeMediaIds = parsed.map(Number).filter((n) => Number.isInteger(n) && n > 0);
        }
      } catch {
        // Ignore malformed remove_media_ids JSON
      }
    }

    if (!title || !subjectName || !activityDate || !Number.isInteger(categoryId)) {
      uploadedFiles.forEach((f) => removeFileIfExists(toPublicPath(f)));
      return res.status(400).json({
        error: 'Title, category, subject/course, and activity date are required.',
      });
    }

    if (!isValidUrlOrEmpty(externalLink)) {
      uploadedFiles.forEach((f) => removeFileIfExists(toPublicPath(f)));
      return res.status(400).json({
        error: 'External link must start with http:// or https://.',
      });
    }

    const conn = await pool.getConnection();
    const filesToDeleteAfterCommit = [];
    try {
      await conn.beginTransaction();

      const [existing] = await conn.execute(
        'SELECT activity_id FROM activities WHERE activity_id = ? LIMIT 1',
        [id]
      );
      if (existing.length === 0) {
        await conn.rollback();
        uploadedFiles.forEach((f) => removeFileIfExists(toPublicPath(f)));
        return res.status(404).json({ error: 'Activity not found.' });
      }

      await conn.execute(
        `UPDATE activities
         SET category_id = ?, title = ?, description = ?, subject_name = ?,
             activity_date = ?, external_link = ?, tags = ?, status = ?, sort_order = ?
         WHERE activity_id = ?`,
        [
          categoryId,
          title,
          description,
          subjectName,
          activityDate,
          externalLink,
          tags,
          status,
          sortOrder,
          id,
        ]
      );

      if (removeMediaIds.length > 0) {
        const placeholders = removeMediaIds.map(() => '?').join(', ');
        const [mediaToDelete] = await conn.execute(
          `SELECT media_id, file_path FROM activity_media
           WHERE activity_id = ? AND media_id IN (${placeholders})`,
          [id, ...removeMediaIds]
        );

        for (const m of mediaToDelete) {
          filesToDeleteAfterCommit.push(m.file_path);
        }

        await conn.execute(
          `DELETE FROM activity_media
           WHERE activity_id = ? AND media_id IN (${placeholders})`,
          [id, ...removeMediaIds]
        );
      }

      for (const file of images) {
        await conn.execute(
          `INSERT INTO activity_media (activity_id, file_name, file_path, file_type, media_type)
           VALUES (?, ?, ?, ?, 'image')`,
          [id, file.originalname, toPublicPath(file), file.mimetype || 'image/jpeg']
        );
      }

      for (const file of documents) {
        await conn.execute(
          `INSERT INTO activity_media (activity_id, file_name, file_path, file_type, media_type)
           VALUES (?, ?, ?, ?, 'document')`,
          [id, file.originalname, toPublicPath(file), file.mimetype || 'application/octet-stream']
        );
      }

      await conn.commit();
      filesToDeleteAfterCommit.forEach(removeFileIfExists);

      const [rows] = await pool.execute(
        `SELECT a.*, c.category_name, u.username AS author_name
         FROM activities a
         INNER JOIN activity_categories c ON c.category_id = a.category_id
         INNER JOIN users u ON u.user_id = a.user_id
         WHERE a.activity_id = ? LIMIT 1`,
        [id]
      );
      const mediaMap = await fetchMediaByActivityIds([id]);

      return res.json({
        activity: {
          ...rows[0],
          media: mediaMap.get(id) || [],
        },
      });
    } catch (dbErr) {
      await conn.rollback();
      uploadedFiles.forEach((f) => removeFileIfExists(toPublicPath(f)));
      throw dbErr;
    } finally {
      conn.release();
    }
  } catch (err) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'Uploaded file exceeds the maximum allowed size.' });
    }
    if (err.message?.includes('Only JPG') || err.message?.includes('Only PDF')) {
      return res.status(400).json({ error: err.message });
    }
    return next(err);
  }
});

// DELETE /api/activities/:id — Admin only (deletes DB row + cascades media + deletes files)
router.delete('/:id', requireAdmin, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid activity ID.' });
    }

    const [mediaRows] = await pool.execute(
      'SELECT file_path FROM activity_media WHERE activity_id = ?',
      [id]
    );

    const [result] = await pool.execute('DELETE FROM activities WHERE activity_id = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Activity not found.' });
    }

    mediaRows.forEach((m) => removeFileIfExists(m.file_path));

    return res.json({ message: 'Activity and associated media deleted successfully.' });
  } catch (err) {
    return next(err);
  }
});

export default router;
