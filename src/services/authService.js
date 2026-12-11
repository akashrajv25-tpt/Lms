/**
 * Auth Service - Supports both Mock (localStorage) and Backend API
 * Set VITE_USE_MOCK_AUTH=false in .env to use your backend
 */

import { apiRequest } from '../config/api';

const USE_MOCK = import.meta.env.VITE_USE_MOCK_AUTH !== 'false';

const STORAGE_KEYS = {
  USERS: 'lms_users',
  CURRENT_USER: 'lms_current_user',
  TOKEN: 'lms_token',
};

// ----------- MOCK (localStorage) -----------
const initUsers = () => {
  const users = localStorage.getItem(STORAGE_KEYS.USERS);
  if (!users) {
    const defaultUsers = [
      { id: '1', email: 'admin@lms.com', password: 'Admin@123', name: 'Admin User', role: 'admin', isActive: true, createdAt: new Date().toISOString() },
      { id: '2', email: 'instructor@lms.com', password: 'Instructor@123', name: 'Instructor Demo', role: 'instructor', isActive: true, createdAt: new Date().toISOString() },
      { id: '3', email: 'student@lms.com', password: 'Student@123', name: 'Student Demo', role: 'student', isActive: true, createdAt: new Date().toISOString() },
    ];
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(defaultUsers));
    return defaultUsers;
  }
  return JSON.parse(users);
};

const getUsers = () => {
  const users = localStorage.getItem(STORAGE_KEYS.USERS);
  return users ? JSON.parse(users) : initUsers();
};

const saveUsers = (users) => {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
};

const cryptoRandomId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;

const mockAuth = {
  login: async (email, password) => {
    const users = getUsers();
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) throw new Error('Invalid email or password');
    if (!user.isActive) throw new Error('Account is deactivated. Contact your administrator.');
    const { password: _, ...safe } = user;
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(safe));
    return safe;
  },
  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
  },
  getCurrentUser: () => {
    const u = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return u ? JSON.parse(u) : null;
  },
  requestPasswordReset: async (email) => {
    const users = getUsers();
    const exists = users.some((user) => user.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      const token = `mock-${cryptoRandomId()}`;
      localStorage.setItem('lms_reset_token', token);
      localStorage.setItem('lms_reset_email', email.toLowerCase());
      return { success: true, message: `Reset link created. Use /reset-password?token=${token}` };
    }
    return { success: true, message: 'If an account exists, a reset link has been sent.' };
  },
  resetPassword: async (token, password) => {
    if (password.length < 8) throw new Error('Password must be at least 8 characters');
    const savedToken = localStorage.getItem('lms_reset_token');
    const email = localStorage.getItem('lms_reset_email');
    if (!savedToken || savedToken !== token || !email) throw new Error('Reset link is invalid or has expired');
    const users = getUsers();
    const user = users.find((item) => item.email.toLowerCase() === email);
    if (!user) throw new Error('User not found');
    user.password = password;
    saveUsers(users);
    localStorage.removeItem('lms_reset_token');
    localStorage.removeItem('lms_reset_email');
    return { success: true, message: 'Password reset successfully. You can now sign in.' };
  },
  createUser: async (userData) => {
    const users = getUsers();
    if (users.some((u) => u.email.toLowerCase() === userData.email.toLowerCase())) throw new Error('User with this email already exists');
    const newUser = { id: String(Date.now()), ...userData, password: userData.password || 'TempPass@123', isActive: true, createdAt: new Date().toISOString() };
    users.push(newUser);
    saveUsers(users);
    const { password: _, ...r } = newUser;
    return r;
  },
  getAllUsers: async () => getUsers().map(({ password, ...u }) => u),
  toggleUserStatus: async (userId) => {
    const users = getUsers();
    const i = users.findIndex((u) => u.id === userId);
    if (i === -1) throw new Error('User not found');
    users[i].isActive = !users[i].isActive;
    saveUsers(users);
    return users[i];
  },
};

// ----------- BACKEND API -----------
const apiAuth = {
  login: async (email, password) => {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (data.token) localStorage.setItem(STORAGE_KEYS.TOKEN, data.token);
    const user = data.user || data;
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    return user;
  },
  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
  },
  getCurrentUser: () => {
    const u = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return u ? JSON.parse(u) : null;
  },
  requestPasswordReset: async (email) => {
    return apiRequest('/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) });
  },
  resetPassword: async (token, password) => {
    return apiRequest('/auth/reset-password', { method: 'POST', body: JSON.stringify({ token, password }) });
  },
  createUser: async (userData) => {
    return apiRequest('/users', { method: 'POST', body: JSON.stringify(userData) });
  },
  getAllUsers: () => apiRequest('/users'),
  toggleUserStatus: async (userId) => {
    return apiRequest(`/users/${userId}/toggle-status`, { method: 'PATCH' });
  },
};

const auth = USE_MOCK ? mockAuth : apiAuth;

export const authService = {
  login: auth.login,
  logout: auth.logout,
  getCurrentUser: auth.getCurrentUser,
  requestPasswordReset: auth.requestPasswordReset,
  resetPassword: auth.resetPassword,
  createUser: auth.createUser,
  getAllUsers: auth.getAllUsers,
  toggleUserStatus: auth.toggleUserStatus,
};
