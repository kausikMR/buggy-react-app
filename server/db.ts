import Database from 'better-sqlite3';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));

// SQLite file lives next to the server code.
const db = new Database(join(__dirname, 'app.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id       INTEGER PRIMARY KEY AUTOINCREMENT,
    email    TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    name     TEXT NOT NULL
  );
`);

// Seed one demo user (plain-text password for local demo only,
// do NOT do this in real apps).
const seed = db.prepare(
  'INSERT OR IGNORE INTO users (email, password, name) VALUES (?, ?, ?)'
);
seed.run('admin@test.com', 'password123', 'Admin User');

export type UserRow = {
  id: number;
  email: string;
  password: string;
  name: string;
};

export default db;
