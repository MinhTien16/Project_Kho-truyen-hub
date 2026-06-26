const pool = require('../config/database');
const { sendSuccess, sendError } = require('../utils/response');

/**
 * chapterController - Xử lý nội dung từng chương truyện
 */

// GET /api/novels/:novelId/chapters
const getChaptersByNovel = async (req, res) => {
  const { novelId } = req.params;
  try {
    const result = await pool.query(
      'SELECT id, title, created_at FROM chapters WHERE novel_id = $1 ORDER BY id ASC',
      [novelId]
    );
    sendSuccess(res, 'Lấy danh sách chương thành công', result.rows);
  } catch (error) {
    sendError(res, error.message);
  }
};

// GET /api/novels/:novelId/chapters/:chapterId
const getChapterById = async (req, res) => {
  const { novelId, chapterId } = req.params;
  try {
    const result = await pool.query(
      'SELECT * FROM chapters WHERE id = $1 AND novel_id = $2',
      [chapterId, novelId]
    );
    
    if (result.rows.length === 0) {
      return sendError(res, 'Không tìm thấy chương', 404);
    }
    
    sendSuccess(res, 'Lấy nội dung chương thành công', result.rows[0]);
  } catch (error) {
    sendError(res, error.message);
  }
};

// POST /api/novels/:novelId/chapters
const createChapter = async (req, res) => {
  const { novelId } = req.params;
  const { title, content } = req.body;

  if (!title || !content) {
    return sendError(res, 'Vui lòng cung cấp tiêu đề và nội dung chương', 400);
  }

  try {
    const result = await pool.query(
      'INSERT INTO chapters (novel_id, title, content) VALUES ($1, $2, $3) RETURNING *',
      [novelId, title, content]
    );
    sendSuccess(res, 'Tạo chương thành công', result.rows[0], 201);
  } catch (error) {
    sendError(res, error.message);
  }
};

// PUT /api/novels/:novelId/chapters/:chapterId
const updateChapter = async (req, res) => {
  const { novelId, chapterId } = req.params;
  const { title, content } = req.body;

  try {
    const result = await pool.query(
      'UPDATE chapters SET title = COALESCE($1, title), content = COALESCE($2, content) WHERE id = $3 AND novel_id = $4 RETURNING *',
      [title, content, chapterId, novelId]
    );

    if (result.rows.length === 0) {
      return sendError(res, 'Không tìm thấy chương', 404);
    }

    sendSuccess(res, 'Cập nhật chương thành công', result.rows[0]);
  } catch (error) {
    sendError(res, error.message);
  }
};

// DELETE /api/novels/:novelId/chapters/:chapterId
const deleteChapter = async (req, res) => {
  const { novelId, chapterId } = req.params;
  try {
    const result = await pool.query(
      'DELETE FROM chapters WHERE id = $1 AND novel_id = $2 RETURNING id',
      [chapterId, novelId]
    );
    
    if (result.rows.length === 0) {
      return sendError(res, 'Không tìm thấy chương', 404);
    }

    sendSuccess(res, 'Xóa chương thành công');
  } catch (error) {
    sendError(res, error.message);
  }
};

module.exports = { getChaptersByNovel, getChapterById, createChapter, updateChapter, deleteChapter };
