import pool from '../config/database.js';
import bcrypt from 'bcryptjs';
import { validateEmail, validateName, validatePassword, validateAddress, validateRole } from '../validators/validation.js';

export const getDashboard = async (req, res) => {
  try {
    const totalUsersResult = await pool.query('SELECT COUNT(*) FROM users');
    const totalStoresResult = await pool.query('SELECT COUNT(*) FROM stores');
    const totalRatingsResult = await pool.query('SELECT COUNT(*) FROM ratings');

    const totalUsers = parseInt(totalUsersResult.rows[0].count);
    const totalStores = parseInt(totalStoresResult.rows[0].count);
    const totalRatings = parseInt(totalRatingsResult.rows[0].count);

    res.json({
      totalUsers,
      totalStores,
      totalRatings
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getUsers = async (req, res) => {
  try {
    const { search, role, sortBy = 'name', sortOrder = 'ASC' } = req.query;

    let query = 'SELECT id, name, email, address, role FROM users';
    const params = [];
    const conditions = [];

    if (search) {
      conditions.push(`(name ILIKE $${params.length + 1} OR email ILIKE $${params.length + 1} OR address ILIKE $${params.length + 1})`);
      params.push(`%${search}%`);
    }

    if (role) {
      conditions.push(`role = $${params.length + 1}`);
      params.push(role);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    const validSortFields = ['name', 'email', 'address', 'role'];
    const sortField = validSortFields.includes(sortBy) ? sortBy : 'name';
    const sortDir = sortOrder.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    query += ` ORDER BY ${sortField} ${sortDir}`;

    const result = await pool.query(query, params);

    res.json({
      users: result.rows,
      total: result.rows.length
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const userResult = await pool.query(
      'SELECT id, name, email, address, role FROM users WHERE id = $1',
      [id]
    );

    if (userResult.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const user = userResult.rows[0];

    if (user.role === 'store_owner') {
      const storeResult = await pool.query(
        `SELECT s.id, s.name, s.email, s.address,
          COALESCE(ROUND(AVG(r.rating)::numeric, 2), 0) as average_rating,
          COUNT(r.id) as total_ratings
         FROM stores s
         LEFT JOIN ratings r ON s.id = r.store_id
         WHERE s.owner_id = $1
         GROUP BY s.id`,
        [id]
      );

      if (storeResult.rows.length > 0) {
        user.store = storeResult.rows[0];
      }
    }

    res.json(user);
  } catch (error) {
    console.error('Get user by ID error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({ error: 'Name, email, password, and role are required' });
    }

    if (!validateName(name)) {
      return res.status(400).json({ error: 'Name must be between 20 and 60 characters' });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    if (!validatePassword(password)) {
      return res.status(400).json({
        error: 'Password must be 8-16 characters, contain at least one uppercase letter and one special character'
      });
    }

    if (!validateAddress(address)) {
      return res.status(400).json({ error: 'Address cannot exceed 400 characters' });
    }

    if (!validateRole(role)) {
      return res.status(400).json({ error: 'Invalid role' });
    }

    const emailExists = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (emailExists.rows.length > 0) {
      return res.status(400).json({ error: 'Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      `INSERT INTO users (name, email, password, address, role)
       VALUES ($1, $2, $3, $4, $5) RETURNING id, name, email, address, role`,
      [name, email, hashedPassword, address || null, role]
    );

    res.status(201).json({
      message: 'User created successfully',
      user: result.rows[0]
    });
  } catch (error) {
    console.error('Create user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getStores = async (req, res) => {
  try {
    const { search, sortBy = 'name', sortOrder = 'ASC' } = req.query;

    let query = `
      SELECT s.id, s.name, s.email, s.address, u.name as owner_name,
        COALESCE(ROUND(AVG(r.rating)::numeric, 2), 0) as average_rating,
        COUNT(r.id) as total_ratings
      FROM stores s
      LEFT JOIN users u ON s.owner_id = u.id
      LEFT JOIN ratings r ON s.id = r.store_id
    `;

    const params = [];
    const conditions = [];

    if (search) {
      conditions.push(`(s.name ILIKE $${params.length + 1} OR s.email ILIKE $${params.length + 1} OR s.address ILIKE $${params.length + 1})`);
      params.push(`%${search}%`);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' GROUP BY s.id, u.name';

    const validSortFields = ['name', 'email', 'address', 'average_rating'];
    const sortField = validSortFields.includes(sortBy) ? sortBy : 'name';
    const sortDir = sortOrder.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    query += ` ORDER BY ${sortField} ${sortDir}`;

    const result = await pool.query(query, params);

    res.json({
      stores: result.rows,
      total: result.rows.length
    });
  } catch (error) {
    console.error('Get stores error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createStore = async (req, res) => {
  try {
    const { name, email, address, owner_id } = req.body;

    if (!name || !email || !owner_id) {
      return res.status(400).json({ error: 'Name, email, and owner ID are required' });
    }

    if (!validateName(name)) {
      return res.status(400).json({ error: 'Store name must be between 20 and 60 characters' });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    if (!validateAddress(address)) {
      return res.status(400).json({ error: 'Address cannot exceed 400 characters' });
    }

    const userExists = await pool.query(
      'SELECT id, role FROM users WHERE id = $1',
      [owner_id]
    );

    if (userExists.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (userExists.rows[0].role !== 'store_owner') {
      return res.status(400).json({ error: 'User must be a store owner' });
    }

    const emailExists = await pool.query('SELECT id FROM stores WHERE email = $1', [email]);
    if (emailExists.rows.length > 0) {
      return res.status(400).json({ error: 'Store email already exists' });
    }

    const result = await pool.query(
      `INSERT INTO stores (name, email, address, owner_id)
       VALUES ($1, $2, $3, $4) RETURNING id, name, email, address, owner_id`,
      [name, email, address || null, owner_id]
    );

    res.status(201).json({
      message: 'Store created successfully',
      store: result.rows[0]
    });
  } catch (error) {
    console.error('Create store error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
