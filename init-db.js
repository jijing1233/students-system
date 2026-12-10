const bcrypt = require('bcryptjs');
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

(async () => {
  const hash = await bcrypt.hash('123456', 10);
  await pool.query(`
    INSERT INTO users (username, password, role)
    VALUES ('admin', $1, 'admin')
    ON CONFLICT(username) DO UPDATE SET password = $1;
  `, [hash]);
  console.log('完成：admin / 123456');
  pool.end();
})();
