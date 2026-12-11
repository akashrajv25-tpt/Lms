# How to Connect Frontend to Backend

## Overview

Your LMS frontend can run in two modes:

| Mode | Use Case |
|------|----------|
| **Mock** | Development without a backend (uses localStorage) |
| **Backend** | Connects to a real API |

---

## Option 1: Use Mock (Current Default)

No setup needed. The app uses localStorage. Works out of the box.

---

## Option 2: Connect to the Example Backend

### Step 1: Start the backend

Open a **new terminal** in VS Code and run:

```bash
cd backend
npm install
npm run dev
```

Backend runs at **http://localhost:3000**

### Step 2: Create `.env` file in project root

Create a file named `.env` in `c:\Users\Keerthana\Desktop\LMS\` with:

```
VITE_API_URL=http://localhost:3000/api
VITE_USE_MOCK_AUTH=false
```

### Step 3: Restart the frontend

Stop the frontend (Ctrl+C) and run again:

```bash
npm run dev
```

Now the login and user management will use the backend API.

---

## Option 3: Connect to Your Own Backend

### 1. Create `.env` in project root

```
VITE_API_URL=https://your-api.com/api
VITE_USE_MOCK_AUTH=false
```

### 2. Backend API Endpoints Required

Your backend must provide:

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Body: `{ email, password }` → Returns `{ user, token }` |
| POST | `/api/auth/forgot-password` | Body: `{ email }` |
| GET | `/api/users` | Headers: `Authorization: Bearer <token>` → Returns user list |
| POST | `/api/users` | Body: `{ name, email, role, password? }` → Create user |
| PATCH | `/api/users/:id/toggle-status` | Toggle user active status |

### 3. CORS

Enable CORS on your backend to allow requests from `http://localhost:5173` (or your frontend URL).

---

## File Reference

- **`src/config/api.js`** – API base URL and fetch helper
- **`src/services/authService.js`** – Switches between mock and API based on `VITE_USE_MOCK_AUTH`
- **`backend/server.js`** – Example Node.js + Express backend
