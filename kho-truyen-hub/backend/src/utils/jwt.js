const jwt = require('jsonwebtoken');

/**
 * jwt.js - Hàm tạo và xác minh token
 */

// Tạo Access Token (Hết hạn sau 7 ngày)
const generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });
};

// Xác minh Token
const verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};

module.exports = { generateToken, verifyToken };
