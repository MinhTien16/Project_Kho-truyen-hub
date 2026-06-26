const express = require('express');
const router = express.Router();
const { authMiddleware, adminMiddleware } = require('../middlewares/auth');
const {
  getStats,
  getAllUsers,
  deleteUser,
  getAllGenres,
  createGenre,
  deleteGenre,
  getAllNovelsAdmin,
  deleteNovelAdmin,
} = require('../controllers/adminController');

/**
 * adminRoutes - Các route quản trị
 */

// Thống kê
router.get('/stats', authMiddleware, adminMiddleware, getStats);

// Quản lý users
router.get('/users', authMiddleware, adminMiddleware, getAllUsers);
router.delete('/users/:id', authMiddleware, adminMiddleware, deleteUser);

// Quản lý thể loại - GET genres là Public
router.get('/genres', getAllGenres);
router.post('/genres', authMiddleware, adminMiddleware, createGenre);
router.delete('/genres/:id', authMiddleware, adminMiddleware, deleteGenre);

// Quản lý truyện (admin)
router.get('/novels', authMiddleware, adminMiddleware, getAllNovelsAdmin);
router.delete('/novels/:id', authMiddleware, adminMiddleware, deleteNovelAdmin);

module.exports = router;
