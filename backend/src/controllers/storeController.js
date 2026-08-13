import pool from '../config/database.js';
import { validateRating } from '../validators/validation.js';

export const getAllStores = async (req, res) => {
  try {
    const { search, sortBy = 'name', sortOrder = 'ASC' } = req.query;
    const userId = req.user?.id;

    let query = `
      SELECT s.id, s.name, s.email, s.address,
        COALESCE(ROUND(AVG(r.rating)::numeric, 2), 0) as average_rating,
        COUNT(r.id) as total_ratings
    `;

    if (userId) {
      query += `, (SELECT rating FROM ratings WHERE user_id = $1 AND store_id = s.id) as user_rating`;
    }

    query += ` FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
    `;

    const params = [];
    const conditions = [];

    if (userId) {
      params.push(userId);
    }

    if (search) {
      const paramIndex = params.length + 1;
      conditions.push(`(s.name ILIKE $${paramIndex} OR s.address ILIKE $${paramIndex})`);
      params.push(`%${search}%`);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' GROUP BY s.id';

    const validSortFields = ['name', 'address', 'average_rating'];
    const sortField = validSortFields.includes(sortBy) ? sortBy : 'name';
    const sortDir = sortOrder.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    query += ` ORDER BY ${sortField} ${sortDir}`;

    const result = await pool.query(query, params);

    res.json({
      stores: result.rows,
      total: result.rows.length
    });
  } catch (error) {
    console.error('Get all stores error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getStoreById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT s.id, s.name, s.email, s.address,
        COALESCE(ROUND(AVG(r.rating)::numeric, 2), 0) as average_rating,
        COUNT(r.id) as total_ratings
       FROM stores s
       LEFT JOIN ratings r ON s.id = r.store_id
       WHERE s.id = $1
       GROUP BY s.id`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Store not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Get store by ID error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const submitRating = async (req, res) => {
  try {
    const { storeId } = req.params;
    const { rating } = req.body;
    const userId = req.user.id;

    if (!validateRating(rating)) {
      return res.status(400).json({ error: 'Rating must be an integer from 1 to 5' });
    }

    const storeExists = await pool.query('SELECT id FROM stores WHERE id = $1', [storeId]);
    if (storeExists.rows.length === 0) {
      return res.status(404).json({ error: 'Store not found' });
    }

    const existingRating = await pool.query(
      'SELECT id FROM ratings WHERE user_id = $1 AND store_id = $2',
      [userId, storeId]
    );

    if (existingRating.rows.length > 0) {
      return res.status(400).json({ error: 'You have already rated this store' });
    }

    const result = await pool.query(
      `INSERT INTO ratings (user_id, store_id, rating)
       VALUES ($1, $2, $3) RETURNING id, user_id, store_id, rating, created_at`,
      [userId, storeId, rating]
    );

    res.status(201).json({
      message: 'Rating submitted successfully',
      rating: result.rows[0]
    });
  } catch (error) {
    console.error('Submit rating error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateRating = async (req, res) => {
  try {
    const { storeId } = req.params;
    const { rating } = req.body;
    const userId = req.user.id;

    if (!validateRating(rating)) {
      return res.status(400).json({ error: 'Rating must be an integer from 1 to 5' });
    }

    const storeExists = await pool.query('SELECT id FROM stores WHERE id = $1', [storeId]);
    if (storeExists.rows.length === 0) {
      return res.status(404).json({ error: 'Store not found' });
    }

    const existingRating = await pool.query(
      'SELECT id FROM ratings WHERE user_id = $1 AND store_id = $2',
      [userId, storeId]
    );

    if (existingRating.rows.length === 0) {
      return res.status(404).json({ error: 'Rating not found' });
    }

    const result = await pool.query(
      `UPDATE ratings SET rating = $1, updated_at = CURRENT_TIMESTAMP
       WHERE user_id = $2 AND store_id = $3
       RETURNING id, user_id, store_id, rating, updated_at`,
      [rating, userId, storeId]
    );

    res.json({
      message: 'Rating updated successfully',
      rating: result.rows[0]
    });
  } catch (error) {
    console.error('Update rating error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
