# LMS Login Portal

A Learning Management System (LMS) authentication portal built with **React**, **JavaScript**, and **Tailwind CSS**.

## Features

- **User Registration** (Admin-created only)
- **Secure Login & Logout** with email & password
- **Password Reset** (Forgot Password flow)
- **Role-Based Access Control (RBAC)** – Admin, Instructor, Student
- **Admin User Management** – Create users, Activate/Deactivate accounts

## Screens

| Screen | Route | Access |
|--------|-------|--------|
| Login | `/login` | Public |
| Forgot Password | `/forgot-password` | Public |
| Dashboard | `/dashboard` | Authenticated |
| User Management | `/users` | Admin only |

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@lms.com | Admin@123 |
| Instructor | instructor@lms.com | Instructor@123 |
| Student | student@lms.com | Student@123 |

## Project Structure

```
src/
├── components/       # Layout, ProtectedRoute
├── context/          # AuthContext (auth state, login, logout)
├── pages/            # LoginPage, ForgotPasswordPage, UserManagementPage, DashboardPage
├── services/         # authService (mock API - replace with real backend)
├── App.jsx
├── main.jsx
└── index.css
```

## Connecting a Real Backend

Replace `src/services/authService.js` with API calls to your backend. The service exposes:

- `login(email, password)`
- `logout()`
- `getCurrentUser()`
- `requestPasswordReset(email)`
- `resetPassword(email, newPassword, token)`
- `createUser(userData)` – Admin
- `getAllUsers()` – Admin
- `toggleUserStatus(userId)` – Admin

## Security Notes (Production)

- Never store passwords in plain text – use bcrypt/argon2 on the backend
- Use HTTPS and secure cookies for sessions
- Implement CSRF protection
- Add rate limiting on login/forgot-password endpoints
- Use JWT or session-based auth with httpOnly cookies
