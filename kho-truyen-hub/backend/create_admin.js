const bcrypt = require('bcrypt');
const { Pool } = require('pg');
require('dotenv').config({ path: './.env' });

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

(async () => {
  try {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash('admin123', salt);
    const email = 'admin@khotruyenhub.com';
    const username = 'Admin';
    const role = 'admin';

    // Xoá user cũ nếu có (cho nhanh)
    await pool.query(`DELETE FROM users WHERE email = '${email}'`);

    // Insert user mới
    await pool.query(`
      INSERT INTO users (username, email, password, role)
      VALUES ('${username}', '${email}', '${hash}', '${role}')
    `);

    console.log('Tạo tài khoản Admin thành công: admin@khotruyenhub.com / admin123');
  } catch (error) {
    console.error('Lỗi:', error);
  } finally {
    await pool.end();
  }
})();
