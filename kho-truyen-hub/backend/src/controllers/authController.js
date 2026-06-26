const bcrypt = require('bcrypt');
const pool = require('../config/database');
const { generateToken } = require('../utils/jwt');
const { sendSuccess, sendError } = require('../utils/response');

/**
 * authController - Xử lý đăng nhập, đăng ký
 */

// POST /api/auth/register
const register = async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return sendError(res, 'Vui lòng cung cấp đủ thông tin', 400);
  }

  try {
    // Kiểm tra email tồn tại
    const userExists = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (userExists.rows.length > 0) {
      return sendError(res, 'Email đã được sử dụng', 400);
    }

    // Mã hoá mật khẩu
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Lưu vào db
    const newUser = await pool.query(
      'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id, username, email, role',
      [username, email, hashedPassword]
    );

    const user = newUser.rows[0];
    const token = generateToken({ id: user.id, role: user.role });

    sendSuccess(res, 'Đăng ký thành công', { user, token }, 201);
  } catch (error) {
    sendError(res, error.message);
  }
};

// POST /api/auth/login
const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return sendError(res, 'Vui lòng cung cấp đủ thông tin', 400);
  }

  try {
    // Tìm user
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (result.rows.length === 0) {
      return sendError(res, 'Email hoặc mật khẩu không đúng', 401);
    }

    const user = result.rows[0];

    // Kiểm tra mật khẩu
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return sendError(res, 'Email hoặc mật khẩu không đúng', 401);
    }

    const token = generateToken({ id: user.id, role: user.role });

    sendSuccess(res, 'Đăng nhập thành công', { 
      user: { id: user.id, username: user.username, email: user.email, role: user.role }, 
      token 
    });
  } catch (error) {
    sendError(res, error.message);
  }
};

// GET /api/auth/profile
const getProfile = async (req, res) => {
  try {
    const result = await pool.query('SELECT id, username, email, role FROM users WHERE id = $1', [req.user.id]);
    if (result.rows.length === 0) {
      return sendError(res, 'Không tìm thấy người dùng', 404);
    }
    sendSuccess(res, 'Lấy thông tin profile thành công', { user: result.rows[0] });
  } catch (error) {
    sendError(res, error.message);
  }
};

module.exports = { register, login, getProfile };
