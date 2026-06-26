const express = require('express');
const router = express.Router();
const { getAllNovels, getNovelById, createNovel, updateNovel, deleteNovel } = require('../controllers/novelController');
const {
  getChaptersByNovel,
  getChapterById,
  createChapter,
  updateChapter,
  deleteChapter
} = require('../controllers/chapterController');
const { authMiddleware } = require('../middlewares/auth');

// GET /api/novels - Lấy danh sách truyện (Public)
router.get('/', getAllNovels);

// GET /api/novels/:id - Lấy chi tiết truyện (Public)
router.get('/:id', getNovelById);

// POST /api/novels - Tạo truyện mới (Yêu cầu đăng nhập)
router.post('/', authMiddleware, createNovel);

// PUT /api/novels/:id - Cập nhật truyện (Yêu cầu đăng nhập)
router.put('/:id', authMiddleware, updateNovel);

// DELETE /api/novels/:id - Xóa truyện (Yêu cầu đăng nhập)
router.delete('/:id', authMiddleware, deleteNovel);

// ==================== QUẢN LÝ CHƯƠNG (CHAPTERS) ====================
// GET /api/novels/:novelId/chapters - Lấy danh sách chương (Public)
router.get('/:novelId/chapters', getChaptersByNovel);

// GET /api/novels/:novelId/chapters/:chapterId - Lấy chi tiết nội dung chương (Public)
router.get('/:novelId/chapters/:chapterId', getChapterById);

// POST /api/novels/:novelId/chapters - Tạo chương mới (Yêu cầu đăng nhập)
router.post('/:novelId/chapters', authMiddleware, createChapter);

// PUT /api/novels/:novelId/chapters/:chapterId - Cập nhật chương (Yêu cầu đăng nhập)
router.put('/:novelId/chapters/:chapterId', authMiddleware, updateChapter);

// DELETE /api/novels/:novelId/chapters/:chapterId - Xóa chương (Yêu cầu đăng nhập)
router.delete('/:novelId/chapters/:chapterId', authMiddleware, deleteChapter);

module.exports = router;

