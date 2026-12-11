/**
 * Example LMS Backend - Node.js + Express
 * Run: cd backend && npm install && npm run dev
 * API runs at http://localhost:3000
 */

import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = Number(process.env.PORT || 3000);
const JWT_SECRET = process.env.JWT_SECRET || 'development-only-secret-change-me';
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const USERS_FILE = path.join(__dirname, 'users.json');

app.use(cors({ origin: CLIENT_ORIGIN.split(',').map((origin) => origin.trim()) }));
app.use(express.json({ limit: '1mb' }));

const defaultUsers = [
  { id: '1', email: 'admin@lms.com', password: 'Admin@123', name: 'Admin User', role: 'admin', isActive: true },
  { id: '2', email: 'instructor@lms.com', password: 'Instructor@123', name: 'Instructor Demo', role: 'instructor', isActive: true },
  { id: '3', email: 'student@lms.com', password: 'Student@123', name: 'Student Demo', role: 'student', isActive: true },
];

const loadUsers = () => {
  if (!fs.existsSync(USERS_FILE)) {
    const users = defaultUsers.map((user) => ({
      ...user,
      passwordHash: bcrypt.hashSync(user.password, 10),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }));
    users.forEach((user) => delete user.password);
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
    return users;
  }
  return JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
};

let users = loadUsers();
const resetTokens = new Map();

const saveUsers = () => fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
const publicUser = ({ passwordHash, resetTokenHash, resetTokenExpires, ...user }) => user;
const normalizeEmail = (email = '') => String(email).trim().toLowerCase();
const validRoles = ['admin', 'instructor', 'student'];

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, '');
  if (!token) return res.status(401).json({ error: 'Authentication required' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    const currentUser = users.find((user) => user.id === req.user.id);
    if (!currentUser || !currentUser.isActive) return res.status(401).json({ error: 'Account is inactive or unavailable' });
    req.user = { ...req.user, role: currentUser.role };
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
};

const requireAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin access required' });
  next();
};

app.get('/api/health', (_req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));

app.post('/api/auth/login', async (req, res) => {
  const email = normalizeEmail(req.body.email);
  const password = String(req.body.password || '');
  if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });

  const user = users.find((item) => normalizeEmail(item.email) === email);
  if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }
  if (!user.isActive) return res.status(403).json({ error: 'Account is deactivated. Contact your administrator.' });

  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '8h' });
  res.json({ user: publicUser(user), token });
});

app.post('/api/auth/forgot-password', (req, res) => {
  const email = normalizeEmail(req.body.email);
  const user = users.find((item) => normalizeEmail(item.email) === email);
  if (user) {
    const token = crypto.randomBytes(32).toString('hex');
    resetTokens.set(token, { userId: user.id, expiresAt: Date.now() + 30 * 60 * 1000 });
  }
  res.json({ success: true, message: 'If an account exists, a reset link has been sent.' });
});

app.post('/api/auth/reset-password', (req, res) => {
  const { token, password } = req.body;
  if (!token || typeof password !== 'string' || password.length < 8) {
    return res.status(400).json({ error: 'A valid reset token and password of at least 8 characters are required' });
  }
  const record = resetTokens.get(token);
  if (!record || record.expiresAt < Date.now()) {
    resetTokens.delete(token);
    return res.status(400).json({ error: 'Reset link is invalid or has expired' });
  }
  const user = users.find((item) => item.id === record.userId);
  if (!user) return res.status(400).json({ error: 'User not found' });
  user.passwordHash = bcrypt.hashSync(password, 10);
  user.updatedAt = new Date().toISOString();
  saveUsers();
  resetTokens.delete(token);
  res.json({ success: true, message: 'Password reset successfully. You can now sign in.' });
});

app.get('/api/auth/me', authMiddleware, (req, res) => {
  const user = users.find((item) => item.id === req.user.id);
  res.json(publicUser(user));
});

app.get('/api/users', authMiddleware, requireAdmin, (_req, res) => {
  res.json(users.map(publicUser));
});

app.post('/api/users', authMiddleware, requireAdmin, (req, res) => {
  const name = String(req.body.name || '').trim();
  const email = normalizeEmail(req.body.email);
  const { role } = req.body;
  const password = String(req.body.password || 'TempPass@123');

  if (!name || !email) return res.status(400).json({ error: 'Name and email are required' });
  if (!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ error: 'Enter a valid email address' });
  if (role && !validRoles.includes(role)) return res.status(400).json({ error: 'Invalid role' });
  if (password.length < 8) return res.status(400).json({ error: 'Password must be at least 8 characters' });
  if (users.some((user) => normalizeEmail(user.email) === email)) {
    return res.status(409).json({ error: 'User with this email already exists' });
  }

  const now = new Date().toISOString();
  const newUser = {
    id: crypto.randomUUID(), name, email, role: role || 'student', isActive: true,
    passwordHash: bcrypt.hashSync(password, 10), createdAt: now, updatedAt: now,
  };
  users.push(newUser);
  saveUsers();
  res.status(201).json(publicUser(newUser));
});

app.patch('/api/users/:id/toggle-status', authMiddleware, requireAdmin, (req, res) => {
  if (req.params.id === req.user.id) return res.status(400).json({ error: 'You cannot deactivate your own account' });
  const user = users.find((item) => item.id === req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  user.isActive = !user.isActive;
  user.updatedAt = new Date().toISOString();
  saveUsers();
  res.json(publicUser(user));
});

app.put('/api/users/:id', authMiddleware, requireAdmin, (req, res) => {
  const user = users.find((item) => item.id === req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  const name = String(req.body.name || '').trim();
  const email = normalizeEmail(req.body.email);
  const { role } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'Name and email are required' });
  if (role && !validRoles.includes(role)) return res.status(400).json({ error: 'Invalid role' });
  if (users.some((item) => item.id !== user.id && normalizeEmail(item.email) === email)) {
    return res.status(409).json({ error: 'User with this email already exists' });
  }
  user.name = name;
  user.email = email;
  if (role) user.role = role;
  if (req.body.password) {
    if (String(req.body.password).length < 8) return res.status(400).json({ error: 'Password must be at least 8 characters' });
    user.passwordHash = bcrypt.hashSync(String(req.body.password), 10);
  }
  user.updatedAt = new Date().toISOString();
  saveUsers();
  res.json(publicUser(user));
});

app.use((_req, res) => res.status(404).json({ error: 'API route not found' }));
app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => console.log(`LMS Backend running at http://localhost:${PORT}`));
