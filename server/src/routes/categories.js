import express from 'express';
import { pool } from '../config/db.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// GET /api/categories — Public
router.get('/', async (_req, res, next) => {
  try {
    const [rows] = await pool.execute(
      `SELECT c.category_id, c.category_name, c.description,
              COUNT(a.activity_id) AS activity_count
       FROM activity_categories c
       LEFT JOIN activities a
         ON a.category_id = c.category_id AND a.status = 'published'
       GROUP BY c.category_id, c.category_name, c.description
       ORDER BY c.category_name ASC`
    );
    return res.json({ categories: rows });
  } catch (err) {
    return next(err);
  }
});

// POST /api/categories — Admin only
router.post('/', requireAdmin, async (req, res, next) => {
  try {
    const categoryName = String(req.body?.category_name || '').trim();
    const description = String(req.body?.description || '').trim() || null;

    if (!categoryName || categoryName.length > 100) {
      return res.status(400).json({
        error: 'Category name is required and must be 100 characters or fewer.',
      });
    }

    const [result] = await pool.execute(
      'INSERT INTO activity_categories (category_name, description) VALUES (?, ?)',
      [categoryName, description]
    );

    return res.status(201).json({
      category: {
        category_id: result.insertId,
        category_name: categoryName,
        description,
      },
    });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'A category with that name already exists.' });
    }
    return next(err);
  }
});

// PUT /api/categories/:id — Admin only
router.put('/:id', requireAdmin, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid category ID.' });
    }

    const categoryName = String(req.body?.category_name || '').trim();
    const description = String(req.body?.description || '').trim() || null;

    if (!categoryName || categoryName.length > 100) {
      return res.status(400).json({
        error: 'Category name is required and must be 100 characters or fewer.',
      });
    }

    const [result] = await pool.execute(
      'UPDATE activity_categories SET category_name = ?, description = ? WHERE category_id = ?',
      [categoryName, description, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Category not found.' });
    }

    return res.json({
      category: {
        category_id: id,
        category_name: categoryName,
        description,
      },
    });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'A category with that name already exists.' });
    }
    return next(err);
  }
});

// DELETE /api/categories/:id — Admin only (blocked if activities exist)
router.delete('/:id', requireAdmin, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid category ID.' });
    }

    const [countRows] = await pool.execute(
      'SELECT COUNT(*) AS cnt FROM activities WHERE category_id = ?',
      [id]
    );
    if (countRows[0].cnt > 0) {
      return res.status(409).json({
        error: `Cannot delete this category because ${countRows[0].cnt} activity(s) are assigned to it. Move or delete those activities first.`,
      });
    }

    const [result] = await pool.execute(
      'DELETE FROM activity_categories WHERE category_id = ?',
      [id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Category not found.' });
    }

    return res.json({ message: 'Category deleted successfully.' });
  } catch (err) {
    return next(err);
  }
});

export default router;
