import express from 'express';
import crypto from 'node:crypto';
import { pool } from '../config/db.js';
import { attachOptionalUser, requireAdmin } from '../middleware/auth.js';
import { removeFileIfExists } from '../middleware/upload.js';
import { toProjectPublicPath, uploadProjectAssets } from '../middleware/projectUpload.js';

const router = express.Router();

function isValidUrlOrEmpty(value) {
  if (!value) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function slugify(text) {
  const base = String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 64);
  return base || `project-${crypto.randomUUID().slice(0, 6)}`;
}

async function generateUniqueSlug(title, excludeId = null) {
  const base = slugify(title);
  let candidate = base;
  let counter = 2;

  // eslint-disable-next-line no-constant-condition
  while (true) {
    const [rows] = excludeId
      ? await pool.execute('SELECT project_id FROM projects WHERE slug = ? AND project_id != ? LIMIT 1', [
          candidate,
          excludeId,
        ])
      : await pool.execute('SELECT project_id FROM projects WHERE slug = ? LIMIT 1', [candidate]);
    if (rows.length === 0) return candidate;
    candidate = `${base}-${counter}`;
    counter += 1;
  }
}

function handleUpload(req, res) {
  return new Promise((resolve, reject) => {
    uploadProjectAssets(req, res, (err) => {
      if (err) return reject(err);
      return resolve();
    });
  });
}

async function fetchFilesByProjectIds(projectIds) {
  if (!projectIds.length) return new Map();
  const placeholders = projectIds.map(() => '?').join(', ');
  const [rows] = await pool.execute(
    `SELECT file_id, project_id, file_name, file_path, file_type, file_kind, uploaded_at
     FROM project_files
     WHERE project_id IN (${placeholders})
     ORDER BY uploaded_at ASC, file_id ASC`,
    projectIds
  );

  const map = new Map();
  for (const row of rows) {
    if (!map.has(row.project_id)) map.set(row.project_id, []);
    map.get(row.project_id).push(row);
  }
  return map;
}

// GET /api/projects — Public (published only) / Admin (published + draft)
router.get('/', attachOptionalUser, async (req, res, next) => {
  try {
    const isAdmin = req.user?.role === 'admin';
    const search = String(req.query.search || '').trim();
    const category = String(req.query.category || '').trim();
    const statusFilter = String(req.query.status || '').trim();

    const where = [];
    const params = [];

    if (!isAdmin) {
      where.push('p.status = ?');
      params.push('published');
    } else if (statusFilter === 'draft' || statusFilter === 'published') {
      where.push('p.status = ?');
      params.push(statusFilter);
    }

    if (category && category !== 'all') {
      where.push('p.category = ?');
      params.push(category);
    }

    if (search) {
      where.push('(p.title LIKE ? OR p.full_title LIKE ? OR p.description LIKE ? OR p.technologies LIKE ?)');
      const likeTerm = `%${search}%`;
      params.push(likeTerm, likeTerm, likeTerm, likeTerm);
    }

    const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';

    const [rows] = await pool.execute(
      `SELECT p.*, u.username AS author_name
       FROM projects p
       INNER JOIN users u ON u.user_id = p.user_id
       ${whereClause}
       ORDER BY p.is_featured DESC, p.created_at DESC, p.project_id DESC`,
      params
    );

    const filesMap = await fetchFilesByProjectIds(rows.map((r) => r.project_id));
    const projects = rows.map((row) => ({
      ...row,
      technologies_list: String(row.technologies || '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      files: filesMap.get(row.project_id) || [],
    }));

    return res.json({ projects });
  } catch (err) {
    return next(err);
  }
});

// GET /api/projects/:idOrSlug — Accessible URL per project
router.get('/:idOrSlug', attachOptionalUser, async (req, res, next) => {
  try {
    const param = String(req.params.idOrSlug || '').trim();
    const isNumeric = /^\d+$/.test(param);

    const [rows] = await pool.execute(
      `SELECT p.*, u.username AS author_name
       FROM projects p
       INNER JOIN users u ON u.user_id = p.user_id
       WHERE ${isNumeric ? 'p.project_id = ?' : 'p.slug = ?'}
       LIMIT 1`,
      [isNumeric ? Number(param) : param]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Project not found.' });
    }

    const project = rows[0];
    if (project.status !== 'published' && req.user?.role !== 'admin') {
      return res.status(404).json({ error: 'Project not found.' });
    }

    const filesMap = await fetchFilesByProjectIds([project.project_id]);
    return res.json({
      project: {
        ...project,
        technologies_list: String(project.technologies || '')
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        files: filesMap.get(project.project_id) || [],
      },
    });
  } catch (err) {
    return next(err);
  }
});

// POST /api/projects — Admin only
router.post('/', requireAdmin, async (req, res, next) => {
  let uploadedFiles = [];
  try {
    await handleUpload(req, res);
    const thumbFile = req.files?.thumbnail?.[0] || null;
    const images = req.files?.images || [];
    const documents = req.files?.documents || [];
    const archives = req.files?.archives || [];
    uploadedFiles = [...(thumbFile ? [thumbFile] : []), ...images, ...documents, ...archives];

    const title = String(req.body?.title || '').trim();
    const fullTitle = String(req.body?.full_title || '').trim() || null;
    const category = String(req.body?.category || '').trim();
    const description = String(req.body?.description || '').trim() || null;
    const technologies = String(req.body?.technologies || '').trim();
    const impactContext = String(req.body?.impact_context || '').trim() || null;
    const liveUrl = String(req.body?.live_url || '').trim() || null;
    const githubUrl = String(req.body?.github_url || '').trim() || null;
    const status = req.body?.status === 'draft' ? 'draft' : 'published';
    const isFeatured = req.body?.is_featured === '1' || req.body?.is_featured === 'true' ? 1 : 0;

    if (!title || !category || !technologies) {
      uploadedFiles.forEach((f) => removeFileIfExists(toProjectPublicPath(f)));
      return res.status(400).json({
        error: 'Project title, category, and technologies are required.',
      });
    }

    if (!isValidUrlOrEmpty(liveUrl) || !isValidUrlOrEmpty(githubUrl)) {
      uploadedFiles.forEach((f) => removeFileIfExists(toProjectPublicPath(f)));
      return res.status(400).json({
        error: 'Live URL and GitHub URL must start with http:// or https://.',
      });
    }

    const slug = await generateUniqueSlug(title);
    const thumbnailPath = thumbFile ? toProjectPublicPath(thumbFile) : null;

    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();

      const [result] = await conn.execute(
        `INSERT INTO projects
           (user_id, slug, title, full_title, category, description, technologies,
            impact_context, thumbnail_path, live_url, github_url, status, is_featured)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          req.user.user_id,
          slug,
          title,
          fullTitle,
          category,
          description,
          technologies,
          impactContext,
          thumbnailPath,
          liveUrl,
          githubUrl,
          status,
          isFeatured,
        ]
      );

      const projectId = result.insertId;

      for (const file of images) {
        await conn.execute(
          `INSERT INTO project_files (project_id, file_name, file_path, file_type, file_kind)
           VALUES (?, ?, ?, ?, 'image')`,
          [projectId, file.originalname, toProjectPublicPath(file), file.mimetype || 'image/jpeg']
        );
      }

      for (const file of documents) {
        await conn.execute(
          `INSERT INTO project_files (project_id, file_name, file_path, file_type, file_kind)
           VALUES (?, ?, ?, ?, 'document')`,
          [
            projectId,
            file.originalname,
            toProjectPublicPath(file),
            file.mimetype || 'application/octet-stream',
          ]
        );
      }

      for (const file of archives) {
        await conn.execute(
          `INSERT INTO project_files (project_id, file_name, file_path, file_type, file_kind)
           VALUES (?, ?, ?, ?, 'archive')`,
          [projectId, file.originalname, toProjectPublicPath(file), file.mimetype || 'application/zip']
        );
      }

      await conn.commit();

      const [rows] = await pool.execute(
        `SELECT p.*, u.username AS author_name
         FROM projects p
         INNER JOIN users u ON u.user_id = p.user_id
         WHERE p.project_id = ? LIMIT 1`,
        [projectId]
      );
      const filesMap = await fetchFilesByProjectIds([projectId]);

      return res.status(201).json({
        project: {
          ...rows[0],
          technologies_list: String(rows[0].technologies || '')
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean),
          files: filesMap.get(projectId) || [],
        },
      });
    } catch (dbErr) {
      await conn.rollback();
      uploadedFiles.forEach((f) => removeFileIfExists(toProjectPublicPath(f)));
      throw dbErr;
    } finally {
      conn.release();
    }
  } catch (err) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'Uploaded file exceeds the 50 MB limit.' });
    }
    if (err.message?.startsWith('Project ') || err.message?.startsWith('Source code ')) {
      return res.status(400).json({ error: err.message });
    }
    return next(err);
  }
});

// PUT /api/projects/:id — Admin only
router.put('/:id', requireAdmin, async (req, res, next) => {
  let uploadedFiles = [];
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid project ID.' });
    }

    await handleUpload(req, res);
    const thumbFile = req.files?.thumbnail?.[0] || null;
    const images = req.files?.images || [];
    const documents = req.files?.documents || [];
    const archives = req.files?.archives || [];
    uploadedFiles = [...(thumbFile ? [thumbFile] : []), ...images, ...documents, ...archives];

    const title = String(req.body?.title || '').trim();
    const fullTitle = String(req.body?.full_title || '').trim() || null;
    const category = String(req.body?.category || '').trim();
    const description = String(req.body?.description || '').trim() || null;
    const technologies = String(req.body?.technologies || '').trim();
    const impactContext = String(req.body?.impact_context || '').trim() || null;
    const liveUrl = String(req.body?.live_url || '').trim() || null;
    const githubUrl = String(req.body?.github_url || '').trim() || null;
    const status = req.body?.status === 'draft' ? 'draft' : 'published';
    const isFeatured = req.body?.is_featured === '1' || req.body?.is_featured === 'true' ? 1 : 0;

    let removeFileIds = [];
    if (req.body?.remove_file_ids) {
      try {
        const parsed = JSON.parse(req.body.remove_file_ids);
        if (Array.isArray(parsed)) {
          removeFileIds = parsed.map(Number).filter((n) => Number.isInteger(n) && n > 0);
        }
      } catch {
        // ignore invalid JSON
      }
    }

    if (!title || !category || !technologies) {
      uploadedFiles.forEach((f) => removeFileIfExists(toProjectPublicPath(f)));
      return res.status(400).json({
        error: 'Project title, category, and technologies are required.',
      });
    }

    if (!isValidUrlOrEmpty(liveUrl) || !isValidUrlOrEmpty(githubUrl)) {
      uploadedFiles.forEach((f) => removeFileIfExists(toProjectPublicPath(f)));
      return res.status(400).json({
        error: 'Live URL and GitHub URL must start with http:// or https://.',
      });
    }

    const conn = await pool.getConnection();
    const filesToDeleteAfterCommit = [];
    try {
      await conn.beginTransaction();

      const [existingRows] = await conn.execute(
        'SELECT project_id, thumbnail_path FROM projects WHERE project_id = ? LIMIT 1',
        [id]
      );
      if (existingRows.length === 0) {
        await conn.rollback();
        uploadedFiles.forEach((f) => removeFileIfExists(toProjectPublicPath(f)));
        return res.status(404).json({ error: 'Project not found.' });
      }

      const oldThumb = existingRows[0].thumbnail_path;
      const newThumb = thumbFile ? toProjectPublicPath(thumbFile) : oldThumb;
      if (thumbFile && oldThumb && oldThumb.startsWith('/uploads/')) {
        filesToDeleteAfterCommit.push(oldThumb);
      }

      await conn.execute(
        `UPDATE projects
         SET title = ?, full_title = ?, category = ?, description = ?, technologies = ?,
             impact_context = ?, thumbnail_path = ?, live_url = ?, github_url = ?,
             status = ?, is_featured = ?
         WHERE project_id = ?`,
        [
          title,
          fullTitle,
          category,
          description,
          technologies,
          impactContext,
          newThumb,
          liveUrl,
          githubUrl,
          status,
          isFeatured,
          id,
        ]
      );

      if (removeFileIds.length > 0) {
        const placeholders = removeFileIds.map(() => '?').join(', ');
        const [toDelete] = await conn.execute(
          `SELECT file_id, file_path FROM project_files
           WHERE project_id = ? AND file_id IN (${placeholders})`,
          [id, ...removeFileIds]
        );
        for (const f of toDelete) filesToDeleteAfterCommit.push(f.file_path);

        await conn.execute(
          `DELETE FROM project_files
           WHERE project_id = ? AND file_id IN (${placeholders})`,
          [id, ...removeFileIds]
        );
      }

      for (const file of images) {
        await conn.execute(
          `INSERT INTO project_files (project_id, file_name, file_path, file_type, file_kind)
           VALUES (?, ?, ?, ?, 'image')`,
          [id, file.originalname, toProjectPublicPath(file), file.mimetype || 'image/jpeg']
        );
      }

      for (const file of documents) {
        await conn.execute(
          `INSERT INTO project_files (project_id, file_name, file_path, file_type, file_kind)
           VALUES (?, ?, ?, ?, 'document')`,
          [id, file.originalname, toProjectPublicPath(file), file.mimetype || 'application/octet-stream']
        );
      }

      for (const file of archives) {
        await conn.execute(
          `INSERT INTO project_files (project_id, file_name, file_path, file_type, file_kind)
           VALUES (?, ?, ?, ?, 'archive')`,
          [id, file.originalname, toProjectPublicPath(file), file.mimetype || 'application/zip']
        );
      }

      await conn.commit();
      filesToDeleteAfterCommit.forEach(removeFileIfExists);

      const [rows] = await pool.execute(
        `SELECT p.*, u.username AS author_name
         FROM projects p
         INNER JOIN users u ON u.user_id = p.user_id
         WHERE p.project_id = ? LIMIT 1`,
        [id]
      );
      const filesMap = await fetchFilesByProjectIds([id]);

      return res.json({
        project: {
          ...rows[0],
          technologies_list: String(rows[0].technologies || '')
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean),
          files: filesMap.get(id) || [],
        },
      });
    } catch (dbErr) {
      await conn.rollback();
      uploadedFiles.forEach((f) => removeFileIfExists(toProjectPublicPath(f)));
      throw dbErr;
    } finally {
      conn.release();
    }
  } catch (err) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'Uploaded file exceeds the 50 MB limit.' });
    }
    if (err.message?.startsWith('Project ') || err.message?.startsWith('Source code ')) {
      return res.status(400).json({ error: err.message });
    }
    return next(err);
  }
});

// PATCH /api/projects/:id/status — Admin only (Publish / Unpublish toggle)
router.patch('/:id/status', requireAdmin, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const status = req.body?.status === 'draft' ? 'draft' : 'published';
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid project ID.' });
    }

    const [result] = await pool.execute(
      'UPDATE projects SET status = ? WHERE project_id = ?',
      [status, id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Project not found.' });
    }
    return res.json({ project_id: id, status });
  } catch (err) {
    return next(err);
  }
});

// DELETE /api/projects/:id — Admin only
router.delete('/:id', requireAdmin, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid project ID.' });
    }

    const [projRows] = await pool.execute(
      'SELECT thumbnail_path FROM projects WHERE project_id = ? LIMIT 1',
      [id]
    );
    const [fileRows] = await pool.execute(
      'SELECT file_path FROM project_files WHERE project_id = ?',
      [id]
    );

    const [result] = await pool.execute('DELETE FROM projects WHERE project_id = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Project not found.' });
    }

    if (projRows[0]?.thumbnail_path?.startsWith('/uploads/')) {
      removeFileIfExists(projRows[0].thumbnail_path);
    }
    fileRows.forEach((f) => removeFileIfExists(f.file_path));

    return res.json({ message: 'Project and attached files deleted.' });
  } catch (err) {
    return next(err);
  }
});

export default router;
