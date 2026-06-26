const pool = require('../config/database');

const initDb = async () => {
  const client = await pool.connect();
  try {
    console.log('⏳ Đang khởi tạo các bảng trong Database...');

    // Bảng users
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(50) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(20) DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Bảng novels
    await client.query(`
      CREATE TABLE IF NOT EXISTS novels (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        author VARCHAR(100) NOT NULL,
        description TEXT,
        category VARCHAR(100),
        views INTEGER DEFAULT 0,
        status VARCHAR(50) DEFAULT 'Đang ra',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Bảng chapters
    await client.query(`
      CREATE TABLE IF NOT EXISTS chapters (
        id SERIAL PRIMARY KEY,
        novel_id INTEGER REFERENCES novels(id) ON DELETE CASCADE,
        title VARCHAR(255) NOT NULL,
        content TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Bảng genres (thể loại truyện)
    await client.query(`
      CREATE TABLE IF NOT EXISTS genres (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) UNIQUE NOT NULL,
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Thêm cột cover_image vào bảng novels
    await client.query(`
      DO $$ BEGIN
        IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='novels' AND column_name='cover_image') THEN
          ALTER TABLE novels ADD COLUMN cover_image TEXT;
        END IF;
      END $$
    `);

    // Thêm cột user_id vào bảng novels (liên kết tác giả đăng truyện)
    await client.query(`
      DO $$ BEGIN
        IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='novels' AND column_name='user_id') THEN
          ALTER TABLE novels ADD COLUMN user_id INTEGER REFERENCES users(id);
        END IF;
      END $$
    `);

    // Thêm cột genre_id vào bảng novels (liên kết thể loại)
    await client.query(`
      DO $$ BEGIN
        IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='novels' AND column_name='genre_id') THEN
          ALTER TABLE novels ADD COLUMN genre_id INTEGER REFERENCES genres(id);
        END IF;
      END $$
    `);

    // Insert các thể loại mẫu
    await client.query(`
      INSERT INTO genres (name, description) VALUES
        ('Tiên Hiệp', 'Truyện về tu tiên, thần tiên'),
        ('Huyền Huyễn', 'Truyện huyền ảo, fantasy'),
        ('Kiếm Hiệp', 'Truyện kiếm hiệp, võ hiệp'),
        ('Ngôn Tình', 'Truyện tình cảm, lãng mạn'),
        ('Đô Thị', 'Truyện đô thị hiện đại'),
        ('Khoa Huyễn', 'Truyện khoa học viễn tưởng'),
        ('Lịch Sử', 'Truyện lịch sử, cổ đại'),
        ('Trinh Thám', 'Truyện trinh thám, phá án'),
        ('Hài Hước', 'Truyện hài hước, giải trí'),
        ('Kinh Dị', 'Truyện kinh dị, ma quái')
      ON CONFLICT (name) DO NOTHING
    `);

    console.log('✅ Khởi tạo các bảng thành công!');
  } catch (error) {
    console.error('❌ Lỗi khởi tạo bảng:', error.message);
  } finally {
    client.release();
  }
};

module.exports = initDb;
