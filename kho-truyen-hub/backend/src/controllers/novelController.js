const pool = require('../config/database');
const { sendSuccess, sendError } = require('../utils/response');

/**
 * novelController - Xử lý CRUD truyện
 */

// GET /api/novels
const getAllNovels = async (req, res) => {
  try {
    const { search, category, status, genre_id, sort } = req.query;
    let query = `
      SELECT n.*, g.name as genre_name,
             (SELECT COUNT(*) FROM chapters c WHERE c.novel_id = n.id)::integer as chapters_count
      FROM novels n 
      LEFT JOIN genres g ON n.genre_id = g.id 
      WHERE 1=1
    `;
    const values = [];
    let idx = 1;

    if (search) {
      query += ` AND n.title ILIKE $${idx}`;
      values.push(`%${search}%`);
      idx++;
    }

    if (category) {
      query += ` AND n.category = $${idx}`;
      values.push(category);
      idx++;
    }

    if (status) {
      query += ` AND n.status = $${idx}`;
      values.push(status);
      idx++;
    }

    if (genre_id) {
      query += ` AND n.genre_id = $${idx}`;
      values.push(parseInt(genre_id));
      idx++;
    }

    // Sắp xếp: theo views DESC nếu sort=views, mặc định theo created_at DESC
    if (sort === 'views') {
      query += ' ORDER BY n.views DESC';
    } else {
      query += ' ORDER BY n.created_at DESC';
    }

    const result = await pool.query(query, values);
    sendSuccess(res, 'Lấy danh sách truyện thành công', result.rows);
  } catch (error) {
    sendError(res, error.message);
  }
};

// GET /api/novels/:id
const getNovelById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM novels WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return sendError(res, 'Không tìm thấy truyện', 404);
    }
    
    sendSuccess(res, 'Lấy chi tiết truyện thành công', result.rows[0]);
  } catch (error) {
    sendError(res, error.message);
  }
};

// POST /api/novels
const createNovel = async (req, res) => {
  const { title, description, category, cover_image, genre_id } = req.body;

  if (!title) {
    return sendError(res, 'Tên truyện là bắt buộc', 400);
  }

  try {
    // JWT chỉ chứa { id, role }, cần query username từ DB
    const userResult = await pool.query('SELECT username FROM users WHERE id = $1', [req.user.id]);
    const author = userResult.rows.length > 0 ? userResult.rows[0].username : 'Unknown';
    const user_id = req.user.id;

    const result = await pool.query(
      'INSERT INTO novels (title, author, description, category, cover_image, user_id, genre_id) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [title, author, description, category, cover_image || null, user_id, genre_id || null]
    );
    sendSuccess(res, 'Tạo truyện thành công', result.rows[0], 201);
  } catch (error) {
    sendError(res, error.message);
  }
};

// PUT /api/novels/:id
const updateNovel = async (req, res) => {
  const { id } = req.params;
  const { title, description, category, status } = req.body;

  try {
    // Check ownership or admin here if needed (skipping for now based on simple MVP)
    const result = await pool.query(
      'UPDATE novels SET title = COALESCE($1, title), description = COALESCE($2, description), category = COALESCE($3, category), status = COALESCE($4, status) WHERE id = $5 RETURNING *',
      [title, description, category, status, id]
    );

    if (result.rows.length === 0) {
      return sendError(res, 'Không tìm thấy truyện', 404);
    }

    sendSuccess(res, 'Cập nhật truyện thành công', result.rows[0]);
  } catch (error) {
    sendError(res, error.message);
  }
};

// DELETE /api/novels/:id
const deleteNovel = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM novels WHERE id = $1 RETURNING id', [id]);
    
    if (result.rows.length === 0) {
      return sendError(res, 'Không tìm thấy truyện', 404);
    }

    sendSuccess(res, 'Xóa truyện thành công');
  } catch (error) {
    sendError(res, error.message);
  }
};

module.exports = { getAllNovels, getNovelById, createNovel, updateNovel, deleteNovel };
