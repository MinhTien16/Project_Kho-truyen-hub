const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load biến môi trường từ file .env
dotenv.config();

const routes = require('./routes');
const initDb = require('./models/initDb');

const app = express();
const PORT = process.env.PORT || 5000;

// Khởi tạo DB
initDb();

// ===== Middlewares =====
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===== Routes =====
app.use('/api', routes);

// Route kiểm tra server hoạt động
app.get('/', (req, res) => {
  res.json({
    message: '📚 Kho Truyện Hub API is running!',
    version: '1.0.0',
  });
});

// ===== Start Server =====
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📡 API: http://localhost:${PORT}/api`);
});
