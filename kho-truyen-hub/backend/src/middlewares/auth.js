const jwt = require('jsonwebtoken');
const { sendError } = require('../utils/response');

/**
 * auth.js - Middleware kiểm tra JWT Token
 * Xác minh User/Admin đã đăng nhập chưa
 */
const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return sendError(res, 'Token không được cung cấp', 401);
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Gắn thông tin user vào request
    req.user = decoded;
    next();
  } catch (error) {
    return sendError(res, 'Token không hợp lệ hoặc đã hết hạn', 401);
  }
};

/**
 * Middleware kiểm tra quyền Admin
 */
const adminMiddleware = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    return sendError(res, 'Không có quyền truy cập', 403);
  }
};

module.exports = { authMiddleware, adminMiddleware };
