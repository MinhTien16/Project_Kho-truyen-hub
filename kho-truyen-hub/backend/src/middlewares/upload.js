const multer = require('multer');

/**
 * upload.js - Middleware xử lý upload file ảnh
 * Sử dụng multer để nhận file, sau đó đẩy lên Cloudinary
 */

// Cấu hình lưu trữ tạm trong bộ nhớ (memory storage)
const storage = multer.memoryStorage();

// Bộ lọc file - chỉ chấp nhận ảnh
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Chỉ chấp nhận file ảnh (jpg, png, gif, webp)'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // Giới hạn 5MB
  },
});

module.exports = upload;
