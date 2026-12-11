# IBM LMS Portal

**Enterprise Learning. One Intelligent Experience.**

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-UI-0055FF?logo=framer&logoColor=white)](https://motion.dev/)
[![Recharts](https://img.shields.io/badge/Recharts-Analytics-22B5BF)](https://recharts.org/)
[![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)](https://reactrouter.com/)

> Repository name: **`nm-ibm-lms-portal`** · Visual system: IBM Blue `#0f62fe` · Accent Teal `#0d9488`

---

## 🧭 Executive Overview

**IBM LMS Portal** is an enterprise-grade learning management experience designed to help organizations deliver training, monitor learner progress, and recognize achievement with credibility and clarity.

Built around an IBM-inspired interface, the portal combines a responsive React 19 application, modular routing, role-based access control, credential-friendly certificate experiences, and an extensible data architecture. It provides a polished foundation for course delivery, learner accountability, administrative operations, and real-time reporting.

| Experience Pillar | What It Enables |
|---|---|
| 🎓 Learning | Structured course and certificate experiences |
| 📊 Analytics | A roadmap for learning velocity and outcome insights |
| 🛡️ Governance | Admin-managed users, roles, and account status |
| 🎨 Experience | Responsive, accessible IBM-inspired visual design |
| 🚀 Scalability | Modular pages, services, and API-ready configuration |

## ✨ Core Features

- **Role-Based Access** — Separate experiences for administrators, instructors, and students.
- **Secure Authentication** — Login, logout, JWT-backed API access, password reset, and protected routes.
- **Admin User Management** — Create users, assign roles, activate accounts, and deactivate access.
- **Responsive Dashboard** — Personalized navigation and account insights across desktop and mobile.
- **Certificate Vault** — Interactive certificate previews with download and print-to-PDF workflows.
- **Mock & Live API Modes** — Run entirely with local mock data or connect to the example Express backend.
- **Persistent Session State** — Current-user and token state stored safely in browser storage.

## 🏅 End-to-End Certification Engine

The certification module provides a verifiable learning-recognition experience:

- Automated eligibility-ready course completion records.
- Interactive certificate preview with recipient and course details.
- Downloadable certificate document and print/save-as-PDF workflow.
- Credential verification and unique credential IDs are prepared for backend integration.
- Dashboard and persistent navigation access to the Certification Vault.

> Advanced certificate issuance automation, cryptographic credential IDs, public verification URLs, and LinkedIn badge sharing are planned for the roadmap.

## 📈 Interactive Analytics & Telemetry

The portal architecture is prepared for **Recharts-powered learning intelligence** covering:

- Learning velocity and active-study trends.
- Module completion rates and course progress.
- Assessment and certification outcomes.
- Weekly study streaks and learner engagement.

> Recharts and telemetry datasets are planned integrations; the current release uses an extensible analytics-ready dashboard foundation.

## 🎞️ Fluid UI/UX & Micro-Interactions

The interface is designed for a modern, low-friction learning experience:

- IBM-inspired cards, elevation, typography, and responsive grids.
- Smooth route transitions and animated interactions ready for **Framer Motion**.
- Animated KPI counters ready for **React CountUp** integration.
- Skeleton loading states planned with **react-loading-skeleton** for stable data fetches.
- Custom mesh-gradient and token-based design system support.

## 🧩 Modular Multi-View Architecture

Client-side navigation is powered by **React Router v7** and is organized around persistent, role-aware views:

| View | Route | Primary Purpose |
|---|---|---|
| Login | `/login` | Secure user authentication |
| Password Recovery | `/forgot-password`, `/reset-password` | Account recovery |
| Dashboard | `/dashboard` | Learning and account overview |
| Course Catalog | `/courses` | Browse and enroll *(roadmap)* |
| Active Player | `/courses/:id/learn` | Module and lesson delivery *(roadmap)* |
| Analytics | `/analytics` | Learning telemetry *(roadmap)* |
| Certification Vault | `/certificates` | Preview, download, and print credentials |
| User Management | `/users` | Admin account administration |

## 🎨 IBM Design System Foundations

- **Primary blue:** `#0f62fe`
- **Accent teal:** `#0d9488`
- **Typography:** IBM Plex Sans / Outfit-ready token system
- **Elevation:** Soft floating-card shadows
- **Layout:** Responsive Tailwind CSS grid and breakpoint system
- **Accessibility:** Semantic controls, protected routes, and keyboard-friendly forms

## 🗂️ Architecture & Folder Structure

```text
nm-ibm-lms-portal/
├── public/
│   └── ads.txt                  # Public static assets
├── src/
│   ├── components/
│   │   ├── Layout.jsx           # Shared authenticated shell
│   │   └── ProtectedRoute.jsx   # Authentication and role guard
│   ├── config/
│   │   └── api.js               # API URL and authenticated fetch helper
│   ├── context/
│   │   └── AuthContext.jsx      # Global authentication state
│   ├── pages/
│   │   ├── DashboardPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── ForgotPasswordPage.jsx
│   │   ├── ResetPasswordPage.jsx
│   │   ├── UserManagementPage.jsx
│   │   └── CertificatesPage.jsx
│   ├── services/
│   │   └── authService.js       # Mock/API authentication adapter
│   ├── App.jsx                  # Route composition
│   ├── index.css                # Tailwind and global design tokens
│   └── main.jsx                 # Application entry point
├── backend/
│   ├── server.js                # Express authentication API
│   └── package.json
├── vite.config.js
├── tailwind.config.js
├── eslint.config.js
├── package.json
└── README.md
```

## 🚀 Quick Start & Local Deployment

### 1. Clone the repository

```bash
git clone https://github.com/akashrajv25-tpt/Lms.git
cd Lms
```

### 2. Install and run the frontend

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in the browser.

### 3. Run the example backend

```bash
cd backend
npm install
npm run dev
```

The API starts at `http://localhost:3000`.

### 4. Quality and production commands

```bash
npm run lint
npm run build
npm run preview
```

The optimized frontend bundle is generated in `dist/`.

## 🔐 Demo Credentials

| Role | Email | Password |
|---|---|---|
| Administrator | `admin@lms.com` | `Admin@123` |
| Instructor | `instructor@lms.com` | `Instructor@123` |
| Student | `student@lms.com` | `Student@123` |

## ⚙️ Environment Configuration

Copy `.env.example` to `.env`:

```dotenv
VITE_API_URL=http://localhost:3000/api
VITE_USE_MOCK_AUTH=true
```

Set `VITE_USE_MOCK_AUTH=false` to use the Express backend.

## 🔌 Backend API

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/auth/login` | Authenticate a user |
| `POST` | `/api/auth/forgot-password` | Initiate password recovery |
| `POST` | `/api/auth/reset-password` | Reset a password |
| `GET` | `/api/auth/me` | Retrieve the authenticated user |
| `GET` | `/api/users` | List users — admin only |
| `POST` | `/api/users` | Create a user — admin only |
| `PUT` | `/api/users/:id` | Update a user — admin only |
| `PATCH` | `/api/users/:id/toggle-status` | Activate or deactivate — admin only |

## 🛣️ Future Roadmap

- [ ] Add AI-powered study-assistant recommendations and learning support.
- [ ] Synchronize learning data with a REST or GraphQL backend service.
- [ ] Add direct LinkedIn credential badge sharing.
- [ ] Build course catalog, enrollment, lesson player, and quiz workflows.
- [ ] Add Recharts dashboards for engagement and performance telemetry.
- [ ] Integrate Framer Motion, React CountUp, and loading skeleton states.
- [ ] Implement unique credential IDs and public certificate verification.
- [ ] Add Stripe or enterprise payment-provider support.
- [ ] Deploy to Vercel or Netlify with CI/CD validation.

## 🤝 Contributing

1. Create a feature branch.
2. Implement and document the change.
3. Run `npm run lint` and `npm run build`.
4. Submit a pull request with screenshots or test evidence.

## 📄 License

Add an organization-approved license such as MIT or Apache-2.0 before public production use.
