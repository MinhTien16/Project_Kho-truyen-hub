const pool = require('../config/database');

/**
 * novelModel - Bảng Truyện
 */

// Tạo bảng novels
const createNovelsTable = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS novels (
      id SERIAL PRIMARY KEY,
      title VARCHAR(500) NOT NULL,
      description TEXT,
      cover_url TEXT,
      author_id INT REFERENCES users(id) ON DELETE CASCADE,
      genre VARCHAR(100),
      status VARCHAR(20) DEFAULT 'ongoing',
      views INT DEFAULT 0,
      rating DECIMAL(3,2) DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  await pool.query(query);
};

// Lấy danh sách truyện
const findAll = async (limit = 20, offset = 0) => {
  const result = await pool.query(
    'SELECT * FROM novels ORDER BY updated_at DESC LIMIT $1 OFFSET $2',
    [limit, offset]
  );
  return result.rows;
};

// Tìm truyện theo ID
const findById = async (id) => {
  const result = await pool.query('SELECT * FROM novels WHERE id = $1', [id]);
  return result.rows[0];
};

// Tạo truyện mới
const create = async ({ title, description, cover_url, author_id, genre }) => {
  const result = await pool.query(
    'INSERT INTO novels (title, description, cover_url, author_id, genre) VALUES ($1, $2, $3, $4, $5) RETURNING *',
    [title, description, cover_url, author_id, genre]
  );
  return result.rows[0];
};

// Cập nhật truyện
const update = async (id, data) => {
  const { title, description, cover_url, genre, status } = data;
  const result = await pool.query(
    'UPDATE novels SET title=$1, description=$2, cover_url=$3, genre=$4, status=$5, updated_at=CURRENT_TIMESTAMP WHERE id=$6 RETURNING *',
    [title, description, cover_url, genre, status, id]
  );
  return result.rows[0];
};

// Xóa truyện
const remove = async (id) => {
  await pool.query('DELETE FROM novels WHERE id = $1', [id]);
};

module.exports = { createNovelsTable, findAll, findById, create, update, remove };
