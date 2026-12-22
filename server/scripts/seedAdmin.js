import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { pool } from '../src/config/db.js';

dotenv.config();

async function seedAdmin() {
  const username = process.env.ADMIN_USERNAME || 'Krisha Publico';
  const email = (process.env.ADMIN_EMAIL || 'admin@kap-portfolio.local').trim().toLowerCase();
  const plainPassword = process.env.ADMIN_PASSWORD || 'ChangeMe!2026';

  const hashed = await bcrypt.hash(plainPassword, 10);

  await pool.execute(
    `INSERT INTO users (username, email, password, role)
     VALUES (?, ?, ?, 'admin')
     ON DUPLICATE KEY UPDATE
       username = VALUES(username),
       password = VALUES(password),
       role = 'admin'`,
    [username, email, hashed]
  );

  console.log(`Admin account ready: ${email} (password hashed with bcrypt).`);
  await pool.end();
}

seedAdmin().catch((err) => {
  console.error('Failed to seed admin account:', err.message);
  process.exit(1);
});
