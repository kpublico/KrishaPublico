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

export default router;
