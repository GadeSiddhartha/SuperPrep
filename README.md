<div align="center">

<img src="https://img.shields.io/badge/SuperPrep-AI%20Career%20Platform-6366f1?style=for-the-badge&logo=lightning&logoColor=white" alt="SuperPrep" />

# ⚡ SuperPrep

### AI-Powered Developer Career Preparation Platform

**Ace every tech interview. Master any technology. Land your dream job.**

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=flat-square&logo=mysql&logoColor=white)](https://mysql.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Gemini AI](https://img.shields.io/badge/Gemini-AI-8E75B2?style=flat-square&logo=google&logoColor=white)](https://ai.google.dev)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[🚀 Live Demo](#) · [📖 Documentation](#-api-endpoints) · [🐛 Report Bug](issues) · [✨ Request Feature](issues)

---

![SuperPrep Dashboard Preview](https://placehold.co/900x500/1a1a27/6366f1?text=SuperPrep+Dashboard&font=raleway)

</div>

---

## 📋 Table of Contents

- [About the Project](#-about-the-project)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Endpoints](#-api-endpoints)
- [Database Schema](#-database-schema)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 About the Project

**SuperPrep** is a full-stack AI-powered career preparation platform built specifically for developers. Whether you're a fresher stepping into your first interview or a senior engineer targeting FAANG — SuperPrep gives you everything you need in one place.

Upload your resume → get AI-personalized interview questions → practice with mock interviews → follow structured roadmaps → track your daily progress → explore trending jobs.

**Built with React, Node.js, MySQL, Tailwind CSS, and Google Gemini AI.**

---

## ✨ Features

### 🔐 Authentication
- Secure register & login with JWT
- Password hashing with bcryptjs
- Protected routes & persistent sessions
- Experience level selection on signup

### 📊 Smart Dashboard
- Daily goal tracker with progress bar
- Continue learning — resume exactly where you left off
- Trending jobs matched to your stack
- Stats: questions viewed, completed, streak count

### 💻 Technology Pages (20+ Technologies)
- Interview questions by level (Fresher → Senior)
- Save & bookmark questions
- Curated resources (docs, articles, videos, books)
- Structured learning roadmaps with timeline

### 🧠 Interview Preparation
- Browse 500+ curated interview questions
- Filter by technology, level, category
- **Mock Interview Mode** — answer a question → get AI feedback with score, strengths, improvements
- Track answered vs pending questions

### 📄 Resume Analyzer
- Upload PDF or DOCX resume
- Auto-extracts 50+ technical skills
- Gemini AI generates 10 personalized interview questions from your skillset
- Questions saved directly to your Interview Prep dashboard

### 💼 Trending Jobs
- Curated developer job listings
- Filter by remote, location, skills
- Job cards with salary, skills required, company info

### 🤖 AI Features (Gemini Pro)
- Resume-based question generation
- Mock interview feedback with scoring
- Concept explanations on demand
- Graceful fallback if API key not set

### 📈 Progress Tracking
- Per-technology activity tracking
- Daily goals & streak system
- Continue learning from last question
- Visual progress by technology

---

## 🛠 Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 18 + Vite | UI framework |
| **Styling** | Tailwind CSS 3 | Utility-first styling |
| **Routing** | React Router v6 | Client-side routing |
| **State** | TanStack Query v5 | Server state & caching |
| **Animations** | Framer Motion | Page transitions |
| **Backend** | Node.js + Express | REST API server |
| **Database** | MySQL 8 | Relational data storage |
| **Auth** | JWT + bcryptjs | Authentication |
| **AI** | Google Gemini Pro | Question generation & feedback |
| **Resume** | pdf-parse + mammoth | PDF & DOCX parsing |
| **Hosting** | Vercel + Clever Cloud | Frontend + Backend |
| **DB Hosting** | Clever Cloud MySQL | Free 256MB MySQL |

---

## 📁 Project Structure

```
superprep/
│
├── 📂 backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js              # MySQL connection pool
│   │   │   └── gemini.js          # Gemini AI initialization
│   │   ├── controllers/
│   │   │   ├── authController.js  # Register, login, profile
│   │   │   ├── interviewController.js  # Questions CRUD
│   │   │   ├── progressController.js   # Learning progress
│   │   │   ├── resumeController.js     # Resume upload & analysis
│   │   │   ├── technologyController.js # Tech pages data
│   │   │   └── jobsController.js       # Trending jobs
│   │   ├── middleware/
│   │   │   ├── auth.js            # JWT verification
│   │   │   ├── validate.js        # Request validation
│   │   │   └── errorHandler.js    # Global error handling
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── interview.js
│   │   │   ├── progress.js
│   │   │   ├── resume.js
│   │   │   ├── jobs.js
│   │   │   └── technologies.js
│   │   ├── services/
│   │   │   ├── geminiService.js   # AI generation & feedback
│   │   │   └── resumeService.js   # File parsing & skill extraction
│   │   ├── database/
│   │   │   ├── schema.sql         # All table definitions
│   │   │   ├── seed.sql           # Initial data (techs, questions)
│   │   │   ├── migrate.js         # Migration runner
│   │   │   └── seed.js            # Seed runner
│   │   ├── app.js                 # Express app setup
│   │   └── server.js              # Entry point
│   ├── .env.example
│   └── package.json
│
├── 📂 frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── common/
│   │   │       ├── Navbar.jsx
│   │   │       ├── LevelBadge.jsx
│   │   │       ├── LoadingScreen.jsx
│   │   │       └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx    # Global auth state
│   │   ├── layouts/
│   │   │   └── AppLayout.jsx
│   │   ├── pages/
│   │   │   ├── Auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Register.jsx
│   │   │   ├── Technology/
│   │   │   │   ├── Technologies.jsx
│   │   │   │   └── TechnologyDetail.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── InterviewPrep.jsx
│   │   │   ├── ResumeAnalyzer.jsx
│   │   │   ├── Jobs.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── Landing.jsx
│   │   ├── services/
│   │   │   └── api.js             # Axios + all API calls
│   │   ├── constants/
│   │   │   └── index.js
│   │   ├── utils/
│   │   │   └── helpers.js
│   │   ├── App.jsx                # Router setup
│   │   ├── main.jsx               # Entry point
│   │   └── index.css              # Global styles
│   ├── .env.example
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── .gitignore
├── render.yaml                    # Render deployment config
├── vercel.json                    # Vercel deployment config
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ → [Download](https://nodejs.org)
- **MySQL** 8+ → [Download](https://dev.mysql.com/downloads/) or use [Clever Cloud](https://clever-cloud.com) (free)
- **Git** → [Download](https://git-scm.com)
- **Gemini API Key** → [Get free key](https://ai.google.dev) (optional — AI features degrade gracefully)

---

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/yourusername/superprep.git
cd superprep
```

**2. Install dependencies**
```bash
# Install backend dependencies
cd backend && npm install

# Install frontend dependencies
cd ../frontend && npm install
```

**3. Configure environment variables**
```bash
# Backend
cp backend/.env.example backend/.env
# Edit backend/.env with your values (see Environment Variables section)

# Frontend
cp frontend/.env.example frontend/.env
# Edit frontend/.env
```

**4. Setup the database**
```bash
cd backend

# Create tables
npm run db:migrate

# Seed with 20 technologies + 500+ questions
npm run db:seed
```

**5. Start development servers**
```bash
# Terminal 1 — Backend (http://localhost:5000)
cd backend && npm run dev

# Terminal 2 — Frontend (http://localhost:5173)
cd frontend && npm run dev
```

Open [http://localhost:5173](http://localhost:5173) 🎉

---

## 🔑 Environment Variables

### Backend — `backend/.env`

```env
# Server
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=superprep

# Authentication
JWT_SECRET=your-random-secret-min-32-chars
JWT_EXPIRES_IN=7d

# Google Gemini AI (get free key at ai.google.dev)
GEMINI_API_KEY=your-gemini-api-key

# CORS
FRONTEND_URL=http://localhost:5173

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
```

### Frontend — `frontend/.env`

```env
VITE_API_URL=http://localhost:5000
```

---

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/auth/register` | ❌ | Register new user |
| `POST` | `/api/auth/login` | ❌ | Login |
| `GET` | `/api/auth/me` | ✅ | Get current user profile |
| `PUT` | `/api/auth/me` | ✅ | Update profile |

### Technologies
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/technologies` | ❌ | List all technologies |
| `GET` | `/api/technologies/:slug` | ❌ | Get tech detail + resources + roadmaps |
| `GET` | `/api/technologies/:slug/resources` | ❌ | Get resources for a tech |
| `POST` | `/api/technologies/:slug/explain` | ✅ | AI explain a concept |

### Interview
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/interview/questions` | ❌ | Get questions (filter by tech/level) |
| `GET` | `/api/interview/questions/:tech/:level` | ❌ | Get questions by tech and level |
| `GET` | `/api/interview/saved` | ✅ | Get user's saved questions |
| `POST` | `/api/interview/save` | ✅ | Save a question |
| `PATCH` | `/api/interview/saved/:id/answered` | ✅ | Mark question as answered |
| `POST` | `/api/interview/feedback` | ✅ | Get AI feedback on answer |

### Progress
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/progress/save` | ✅ | Save learning progress |
| `GET` | `/api/progress/latest` | ✅ | Get latest progress + continue learning |
| `GET` | `/api/progress/stats` | ✅ | Get user statistics |

### Resume
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/resume/upload` | ✅ | Upload & analyze resume (PDF/DOCX) |
| `GET` | `/api/resume/analysis` | ✅ | Get previous analysis results |

### Jobs
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/jobs/trending` | ❌ | Get trending jobs |
| `GET` | `/api/jobs/tech/:technology` | ❌ | Get jobs by technology |

---

## 🗄 Database Schema

```
users               → id, name, email, password, experience_level, target_role
technologies        → id, name, slug, description, icon, color, category, is_trending
interview_questions → id, technology_slug, question, answer, level, category
resources           → id, technology_slug, title, url, type, is_free
roadmaps            → id, technology_slug, title, steps (JSON), estimated_weeks
user_progress       → id, user_id, technology_slug, question_id, action_type
saved_questions     → id, user_id, question_id, custom_question, source, is_answered
user_skills         → id, user_id, skill, source (resume/manual)
daily_goals         → id, user_id, goal_date, questions_target, questions_completed
```

---

## 🌐 Deployment

### Free Deployment Stack

| Service | Platform | Cost |
|---------|----------|------|
| Frontend | [Vercel](https://vercel.com) | Free forever |
| Backend | [Clever Cloud](https://clever-cloud.com) | Free |
| Database | [Clever Cloud MySQL](https://clever-cloud.com) | Free 256MB |

---

### Deploy Database (Clever Cloud MySQL)

1. Sign up at [clever-cloud.com](https://clever-cloud.com)
2. **Create** → **Add-on** → **MySQL** → **DEV plan (free)**
3. Copy credentials from the **Dashboard** tab

---

### Deploy Backend (Clever Cloud)

1. **Create** → **Application** → **Node.js** → connect GitHub repo
2. Set **App folder** → `/backend`
3. Link your MySQL add-on under **Service Dependencies**
4. Add all environment variables under **Environment variables** tab
5. Set `PORT=8080` (Clever Cloud default)
6. Deploy → get your URL: `https://your-app.cleverapps.io`

---

### Deploy Frontend (Vercel)

1. Go to [vercel.com](https://vercel.com) → **Add New Project**
2. Import your GitHub repo
3. Set **Root Directory** → `frontend`
4. Add environment variable:
   ```
   VITE_API_URL = https://your-backend.cleverapps.io
   ```
5. Click **Deploy** ✅

---

### After Deploying — Run Migrations

In Clever Cloud dashboard → your backend app → **Console**:
```bash
npm run db:migrate
npm run db:seed
```

---

## 🤝 Contributing

Contributions are welcome! Here's how:

```bash
# 1. Fork the project
# 2. Create your feature branch
git checkout -b feature/AmazingFeature

# 3. Commit your changes
git commit -m 'Add AmazingFeature'

# 4. Push to the branch
git push origin feature/AmazingFeature

# 5. Open a Pull Request
```

### Ideas for Contributions
- 🌐 Add more technologies (Go, Rust, Flutter, etc.)
- ❓ Add more interview questions
- 🎨 UI/UX improvements
- 🔌 Integrate a real Jobs API (Adzuna, JSearch)
- 📊 Add analytics charts
- 🃏 Add flashcard mode
- 🏆 Add leaderboard/gamification

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

## 🙏 Acknowledgements

- [Google Gemini AI](https://ai.google.dev) — AI question generation
- [Lucide React](https://lucide.dev) — Beautiful icons
- [TanStack Query](https://tanstack.com/query) — Powerful data fetching
- [Framer Motion](https://framer.com/motion) — Smooth animations
- [Tailwind CSS](https://tailwindcss.com) — Utility-first styling

---

<div align="center">

**Built with ❤️ for developers preparing for their next big interview**

⭐ **Star this repo if it helped you!** ⭐

[🔝 Back to Top](#-superprep)

</div>
