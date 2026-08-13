import pool from '../config/database.js';

export const getOwnerDashboard = async (req, res) => {
  try {
    const ownerId = req.user.id;

    const result = await pool.query(
      `SELECT s.id, s.name, s.email, s.address,
        COALESCE(ROUND(AVG(r.rating)::numeric, 2), 0) as average_rating,
        COUNT(r.id) as total_ratings
       FROM stores s
       LEFT JOIN ratings r ON s.id = r.store_id
       WHERE s.owner_id = $1
       GROUP BY s.id`,
      [ownerId]
    );

    if (result.rows.length === 0) {
      return res.json({
        message: 'No stores found',
        store: null
      });
    }

    const store = result.rows[0];

    res.json({
      store
    });
  } catch (error) {
    console.error('Get owner dashboard error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getOwnerRatings = async (req, res) => {
  try {
    const ownerId = req.user.id;

    const storeResult = await pool.query(
      'SELECT id FROM stores WHERE owner_id = $1',
      [ownerId]
    );

    if (storeResult.rows.length === 0) {
      return res.json({
        message: 'No stores found',
        ratings: []
      });
    }

    const storeIds = storeResult.rows.map(row => row.id);

    const ratingsResult = await pool.query(
      `SELECT r.id, r.rating, r.created_at, r.updated_at,
        u.id as user_id, u.name as user_name, u.email as user_email,
        s.id as store_id, s.name as store_name
       FROM ratings r
       JOIN users u ON r.user_id = u.id
       JOIN stores s ON r.store_id = s.id
       WHERE s.owner_id = $1
       ORDER BY r.created_at DESC`,
      [ownerId]
    );

    const ratings = ratingsResult.rows;

    res.json({
      ratings,
      total: ratings.length
    });
  } catch (error) {
    console.error('Get owner ratings error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
