import pool from '../config/database.js';
import bcrypt from 'bcryptjs';

const seedDatabase = async () => {
  try {
    console.log('Starting database seed...');

    // Clear existing data
    await pool.query('DELETE FROM ratings;');
    await pool.query('DELETE FROM stores;');
    await pool.query('DELETE FROM users;');

    // Reset ID sequences
    await pool.query('ALTER SEQUENCE users_id_seq RESTART WITH 1;');
    await pool.query('ALTER SEQUENCE stores_id_seq RESTART WITH 1;');
    await pool.query('ALTER SEQUENCE ratings_id_seq RESTART WITH 1;');

    console.log('Cleared existing data');

    // Hash passwords for different user roles
    const adminPassword = await bcrypt.hash('Saniya@Admin123', 10);
    const ownerPassword = await bcrypt.hash('Rahul@Store123', 10);
    const userPassword = await bcrypt.hash('Aarav@User123', 10);

    // --------------------------------------------------
    // ADMIN USER
    // --------------------------------------------------

    const adminResult = await pool.query(
      `INSERT INTO users (name, email, password, address, role)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [
        'Saniya Mane System Administrator',
        'saniya.mane@example.com',
        adminPassword,
        'Kolhapur, Maharashtra, India',
        'admin'
      ]
    );

    const adminId = adminResult.rows[0].id;

    console.log('Admin created with ID:', adminId);

    // --------------------------------------------------
    // STORE OWNERS
    // --------------------------------------------------

    const owner1Result = await pool.query(
      `INSERT INTO users (name, email, password, address, role)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [
        'Rahul Patil Store Owner',
        'rahul.patil@example.com',
        ownerPassword,
        'Kolhapur, Maharashtra, India',
        'store_owner'
      ]
    );

    const owner1Id = owner1Result.rows[0].id;

    const owner2Result = await pool.query(
      `INSERT INTO users (name, email, password, address, role)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [
        'Priya Kulkarni Store Owner',
        'priya.kulkarni@example.com',
        ownerPassword,
        'Pune, Maharashtra, India',
        'store_owner'
      ]
    );

    const owner2Id = owner2Result.rows[0].id;

    const owner3Result = await pool.query(
      `INSERT INTO users (name, email, password, address, role)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [
        'Aditya Deshmukh Store Owner',
        'aditya.deshmukh@example.com',
        ownerPassword,
        'Mumbai, Maharashtra, India',
        'store_owner'
      ]
    );

    const owner3Id = owner3Result.rows[0].id;

    console.log('Store owners created');

    // --------------------------------------------------
    // NORMAL USERS
    // --------------------------------------------------

    const user1Result = await pool.query(
      `INSERT INTO users (name, email, password, address, role)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [
        'Aarav Sharma Regular User',
        'aarav.sharma@example.com',
        userPassword,
        'Kolhapur, Maharashtra, India',
        'user'
      ]
    );

    const user1Id = user1Result.rows[0].id;

    const user2Result = await pool.query(
      `INSERT INTO users (name, email, password, address, role)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [
        'Ananya Joshi Regular User',
        'ananya.joshi@example.com',
        userPassword,
        'Pune, Maharashtra, India',
        'user'
      ]
    );

    const user2Id = user2Result.rows[0].id;

    const user3Result = await pool.query(
      `INSERT INTO users (name, email, password, address, role)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [
        'Rohan Jadhav Regular User',
        'rohan.jadhav@example.com',
        userPassword,
        'Sangli, Maharashtra, India',
        'user'
      ]
    );

    const user3Id = user3Result.rows[0].id;

    const user4Result = await pool.query(
      `INSERT INTO users (name, email, password, address, role)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [
        'Neha Chavan Regular User',
        'neha.chavan@example.com',
        userPassword,
        'Satara, Maharashtra, India',
        'user'
      ]
    );

    const user4Id = user4Result.rows[0].id;

    console.log('Normal users created');

    // --------------------------------------------------
    // STORES
    // --------------------------------------------------

    const store1Result = await pool.query(
      `INSERT INTO stores (name, email, address, owner_id)
       VALUES ($1, $2, $3, $4)
       RETURNING id`,
      [
        'Kolhapur Electronics and Gadgets',
        'kolhapur.electronics@example.com',
        'Rajarampuri, Kolhapur, Maharashtra',
        owner1Id
      ]
    );

    const store1Id = store1Result.rows[0].id;

    const store2Result = await pool.query(
      `INSERT INTO stores (name, email, address, owner_id)
       VALUES ($1, $2, $3, $4)
       RETURNING id`,
      [
        'Maharashtra Coffee and Cafe',
        'maharashtra.cafe@example.com',
        'FC Road, Pune, Maharashtra',
        owner2Id
      ]
    );

    const store2Id = store2Result.rows[0].id;

    const store3Result = await pool.query(
      `INSERT INTO stores (name, email, address, owner_id)
       VALUES ($1, $2, $3, $4)
       RETURNING id`,
      [
        'City Fashion and Lifestyle Store',
        'city.fashion@example.com',
        'Laxmi Road, Pune, Maharashtra',
        owner3Id
      ]
    );

    const store3Id = store3Result.rows[0].id;

    console.log('Stores created');

    // --------------------------------------------------
    // RATINGS
    // --------------------------------------------------

    await pool.query(
      `INSERT INTO ratings (user_id, store_id, rating)
       VALUES ($1, $2, $3)`,
      [user1Id, store1Id, 5]
    );

    await pool.query(
      `INSERT INTO ratings (user_id, store_id, rating)
       VALUES ($1, $2, $3)`,
      [user2Id, store1Id, 4]
    );

    await pool.query(
      `INSERT INTO ratings (user_id, store_id, rating)
       VALUES ($1, $2, $3)`,
      [user3Id, store1Id, 5]
    );

    await pool.query(
      `INSERT INTO ratings (user_id, store_id, rating)
       VALUES ($1, $2, $3)`,
      [user4Id, store1Id, 3]
    );

    await pool.query(
      `INSERT INTO ratings (user_id, store_id, rating)
       VALUES ($1, $2, $3)`,
      [user1Id, store2Id, 4]
    );

    await pool.query(
      `INSERT INTO ratings (user_id, store_id, rating)
       VALUES ($1, $2, $3)`,
      [user2Id, store2Id, 5]
    );

    await pool.query(
      `INSERT INTO ratings (user_id, store_id, rating)
       VALUES ($1, $2, $3)`,
      [user3Id, store3Id, 4]
    );

    await pool.query(
      `INSERT INTO ratings (user_id, store_id, rating)
       VALUES ($1, $2, $3)`,
      [user4Id, store3Id, 2]
    );

    console.log('Ratings inserted');

    // --------------------------------------------------
    // DEVELOPMENT LOGIN DETAILS
    // --------------------------------------------------

    console.log('');
    console.log('=== Database Seeded Successfully ===');
    console.log('');
    console.log('Development Login Credentials:');
    console.log('');

    console.log('ADMIN:');
    console.log('  Email: saniya.mane@example.com');
    console.log('  Password: Saniya@Admin123');
    console.log('');

    console.log('STORE OWNER:');
    console.log('  Email: rahul.patil@example.com');
    console.log('  Password: Rahul@Store123');
    console.log('');

    console.log('NORMAL USER:');
    console.log('  Email: aarav.sharma@example.com');
    console.log('  Password: Aarav@User123');
    console.log('');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();