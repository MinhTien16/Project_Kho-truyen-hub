const pool = require('../config/database');

/**
 * userModel - Bảng người dùng
 * Tạo bảng và các hàm truy vấn liên quan
 */

// Tạo bảng users
const createUsersTable = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      email VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      display_name VARCHAR(100),
      avatar_url TEXT,
      role VARCHAR(20) DEFAULT 'reader',
      points INT DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  await pool.query(query);
};

// Tìm user theo email
const findByEmail = async (email) => {
  const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
  return result.rows[0];
};

// Tìm user theo ID
const findById = async (id) => {
  const result = await pool.query('SELECT id, email, display_name, avatar_url, role, points, created_at FROM users WHERE id = $1', [id]);
  return result.rows[0];
};

// Tạo user mới
const create = async ({ email, password, display_name }) => {
  const result = await pool.query(
    'INSERT INTO users (email, password, display_name) VALUES ($1, $2, $3) RETURNING id, email, display_name, role',
    [email, password, display_name]
  );
  return result.rows[0];
};

module.exports = { createUsersTable, findByEmail, findById, create };
