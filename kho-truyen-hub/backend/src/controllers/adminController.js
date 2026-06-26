const pool = require('../config/database');
const { sendSuccess, sendError } = require('../utils/response');

/**
 * adminController - Xử lý các chức năng quản trị
 */

// GET /api/admin/stats - Thống kê tổng quan
const getStats = async (req, res) => {
  try {
    const usersCount = await pool.query('SELECT COUNT(*) FROM users');
    const novelsCount = await pool.query('SELECT COUNT(*) FROM novels');
    const chaptersCount = await pool.query('SELECT COUNT(*) FROM chapters');
    const totalViews = await pool.query('SELECT COALESCE(SUM(views), 0) as total FROM novels');

    sendSuccess(res, 'Lấy thống kê thành công', {
      totalUsers: parseInt(usersCount.rows[0].count),
      totalNovels: parseInt(novelsCount.rows[0].count),
      totalChapters: parseInt(chaptersCount.rows[0].count),
      totalViews: parseInt(totalViews.rows[0].total),
    });
  } catch (error) {
    sendError(res, error.message);
  }
};

// GET /api/admin/users - Lấy danh sách tất cả users
const getAllUsers = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, username, email, role, created_at FROM users ORDER BY created_at DESC'
    );
    sendSuccess(res, 'Lấy danh sách users thành công', result.rows);
  } catch (error) {
    sendError(res, error.message);
  }
};

// DELETE /api/admin/users/:id - Xoá user theo id
const deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    // Không cho xoá chính mình
    if (parseInt(id) === req.user.id) {
      return sendError(res, 'Không thể xoá chính mình', 400);
    }

    const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING id', [id]);

    if (result.rows.length === 0) {
      return sendError(res, 'Không tìm thấy user', 404);
    }

    sendSuccess(res, 'Xoá user thành công');
  } catch (error) {
    sendError(res, error.message);
  }
};

// GET /api/admin/genres - Lấy danh sách thể loại (Public)
const getAllGenres = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM genres ORDER BY name ASC');
    sendSuccess(res, 'Lấy danh sách thể loại thành công', result.rows);
  } catch (error) {
    sendError(res, error.message);
  }
};

// POST /api/admin/genres - Tạo thể loại mới
const createGenre = async (req, res) => {
  const { name, description } = req.body;

  if (!name) {
    return sendError(res, 'Tên thể loại là bắt buộc', 400);
  }

  try {
    const result = await pool.query(
      'INSERT INTO genres (name, description) VALUES ($1, $2) RETURNING *',
      [name, description || null]
    );
    sendSuccess(res, 'Tạo thể loại thành công', result.rows[0], 201);
  } catch (error) {
    if (error.code === '23505') {
      return sendError(res, 'Thể loại đã tồn tại', 400);
    }
    sendError(res, error.message);
  }
};

// DELETE /api/admin/genres/:id - Xoá thể loại
const deleteGenre = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM genres WHERE id = $1 RETURNING id', [id]);

    if (result.rows.length === 0) {
      return sendError(res, 'Không tìm thấy thể loại', 404);
    }

    sendSuccess(res, 'Xoá thể loại thành công');
  } catch (error) {
    sendError(res, error.message);
  }
};

// GET /api/admin/novels - Lấy danh sách truyện kèm tên tác giả (admin duyệt)
const getAllNovelsAdmin = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT n.*, u.username as uploader_name, g.name as genre_name
      FROM novels n
      LEFT JOIN users u ON n.user_id = u.id
      LEFT JOIN genres g ON n.genre_id = g.id
      ORDER BY n.created_at DESC
    `);
    sendSuccess(res, 'Lấy danh sách truyện thành công', result.rows);
  } catch (error) {
    sendError(res, error.message);
  }
};

// DELETE /api/admin/novels/:id - Xoá truyện bất kỳ (admin)
const deleteNovelAdmin = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM novels WHERE id = $1 RETURNING id', [id]);

    if (result.rows.length === 0) {
      return sendError(res, 'Không tìm thấy truyện', 404);
    }

    sendSuccess(res, 'Xoá truyện thành công');
  } catch (error) {
    sendError(res, error.message);
  }
};

module.exports = {
  getStats,
  getAllUsers,
  deleteUser,
  getAllGenres,
  createGenre,
  deleteGenre,
  getAllNovelsAdmin,
  deleteNovelAdmin,
};
