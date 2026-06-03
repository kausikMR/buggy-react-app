import express, { type Request, type Response } from 'express';
import cors from 'cors';
import db, { type UserRow } from './db.js';

const app = express();
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

type LoginBody = { email?: string; password?: string };

// POST /api/login -> { success, user? , message? }
// NOTE: this endpoint always responds 200. A failed login is signalled by
// { success: false } in the body, NOT by an HTTP error status.
app.post('/api/login', (req: Request<unknown, unknown, LoginBody>, res: Response) => {
  const { email, password } = req.body ?? {};

  const user = db
    .prepare('SELECT id, email, password, name FROM users WHERE email = ?')
    .get(email) as UserRow | undefined;

  if (!user || user.password !== password) {
    return res.json({ success: false, message: 'Invalid email or password.' });
  }

  return res.json({
    success: true,
    user: { id: user.id, email: user.email, name: user.name },
  });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
