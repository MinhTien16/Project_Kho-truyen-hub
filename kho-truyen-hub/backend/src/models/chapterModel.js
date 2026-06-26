const pool = require('../config/database');

/**
 * chapterModel - Bảng Chương truyện
 * Sử dụng kiểu dữ liệu TEXT cho nội dung chương (hỗ trợ HTML từ text editor)
 */

// Tạo bảng chapters
const createChaptersTable = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS chapters (
      id SERIAL PRIMARY KEY,
      novel_id INT REFERENCES novels(id) ON DELETE CASCADE,
      chapter_number INT NOT NULL,
      title VARCHAR(500) NOT NULL,
      content TEXT NOT NULL,
      views INT DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  await pool.query(query);
};

// Lấy danh sách chương theo truyện
const findByNovelId = async (novelId) => {
  const result = await pool.query(
    'SELECT id, chapter_number, title, views, created_at FROM chapters WHERE novel_id = $1 ORDER BY chapter_number ASC',
    [novelId]
  );
  return result.rows;
};

// Lấy nội dung chương
const findById = async (id) => {
  const result = await pool.query('SELECT * FROM chapters WHERE id = $1', [id]);
  return result.rows[0];
};

// Tạo chương mới
const create = async ({ novel_id, chapter_number, title, content }) => {
  const result = await pool.query(
    'INSERT INTO chapters (novel_id, chapter_number, title, content) VALUES ($1, $2, $3, $4) RETURNING *',
    [novel_id, chapter_number, title, content]
  );
  return result.rows[0];
};

// Cập nhật chương
const update = async (id, { title, content }) => {
  const result = await pool.query(
    'UPDATE chapters SET title=$1, content=$2, updated_at=CURRENT_TIMESTAMP WHERE id=$3 RETURNING *',
    [title, content, id]
  );
  return result.rows[0];
};

// Xóa chương
const remove = async (id) => {
  await pool.query('DELETE FROM chapters WHERE id = $1', [id]);
};

module.exports = { createChaptersTable, findByNovelId, findById, create, update, remove };
