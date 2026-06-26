/**
 * response.js - Chuẩn hóa format trả về cho Frontend
 */

// Response thành công
const sendSuccess = (res, message = 'Thành công', data = null, statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

// Response thất bại
const sendError = (res, message = 'Đã xảy ra lỗi', statusCode = 500) => {
  return res.status(statusCode).json({
    success: false,
    message,
    data: null,
  });
};

module.exports = { sendSuccess, sendError };
