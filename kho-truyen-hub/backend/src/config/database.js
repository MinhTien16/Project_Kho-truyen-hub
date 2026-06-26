const { Pool } = require('pg');

/**
 * database.js - Kết nối với PostgreSQL (Supabase)
 * Sử dụng connection pool để tối ưu hiệu năng
 */
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

// Kiểm tra kết nối
pool.on('connect', () => {
  console.log('✅ Connected to PostgreSQL database');
});

pool.on('error', (err) => {
  console.error('❌ Database connection error:', err.message);
});

module.exports = pool;
