# ⚡ SuperPrep — AI Career Preparation Platform

A full-stack AI-powered developer career preparation platform. Practice interviews, follow tech roadmaps, analyze your resume, and track your progress — all powered by Gemini AI.

---

## ✨ Features

- 🔐 **JWT Authentication** — Register, login, secure sessions
- 📊 **Dashboard** — Stats, daily goals, continue learning, trending jobs
- 💻 **20+ Technology Pages** — Questions, resources, roadmaps per tech
- 🧠 **Interview Prep** — Saved questions, mock interview with AI feedback
- 📄 **Resume Analyzer** — Upload resume → extract skills → generate personalized questions
- 💼 **Trending Jobs** — Curated developer job listings
- 🤖 **Gemini AI** — Question generation, answer feedback, concept explanations
- 📈 **Progress Tracking** — Continue learning journey, daily streaks

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MySQL (PlanetScale) |
| Auth | JWT + bcryptjs |
| AI | Google Gemini API |
| Resume | pdf-parse + mammoth |
| Hosting | Vercel (frontend) + Render (backend) |

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 18+
- MySQL 8+ (local or PlanetScale account)
- Google Gemini API key (free at [ai.google.dev](https://ai.google.dev))

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/superprep.git
cd superprep
npm install      # installs concurrently
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure Environment Variables

**Backend** — copy `.env.example` to `.env` and fill in:
```bash
cp backend/.env.example backend/.env
```

```env
PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=superprep

JWT_SECRET=your-random-secret-here
JWT_EXPIRES_IN=7d

GEMINI_API_KEY=your-gemini-api-key
FRONTEND_URL=http://localhost:5173
```

**Frontend** — copy `.env.example` to `.env`:
```bash
cp frontend/.env.example frontend/.env
```

```env
VITE_API_URL=http://localhost:5000
```

### 3. Setup Database

```bash
# Create the database
mysql -u root -p -e "CREATE DATABASE superprep;"

# Run migrations (creates all tables)
cd backend && npm run db:migrate

# Seed with technologies, questions, resources
npm run db:seed
```

### 4. Run Development Servers

```bash
# From root — runs both frontend and backend
cd ..
npm run dev

# Or separately:
npm run dev:backend   # http://localhost:5000
npm run dev:frontend  # http://localhost:5173
```

Open [http://localhost:5173](http://localhost:5173) 🎉

---

## 🌐 Deployment

### Frontend → Vercel

1. Push to GitHub
2. Import repo in [vercel.com](https://vercel.com)
3. Set **Root Directory** to `frontend`
4. Add environment variable: `VITE_API_URL=https://your-backend.onrender.com`
5. Deploy!

### Backend → Render

1. Create account at [render.com](https://render.com)
2. New → Web Service → Connect your repo
3. Set **Root Directory** to `backend`
4. **Build Command**: `npm install`
5. **Start Command**: `npm start`
6. Add all environment variables from `.env`
7. Deploy!

### Database → PlanetScale

1. Create account at [planetscale.com](https://planetscale.com)
2. Create database `superprep`
3. Get connection string → fill `DB_*` env vars
4. Run `npm run db:migrate` and `npm run db:seed` pointing to PlanetScale

---

## 📁 Project Structure

```
superprep/
├── backend/
│   └── src/
│       ├── config/          # DB, Gemini init
│       ├── controllers/     # Route handlers
│       ├── middleware/       # Auth, validation, errors
│       ├── routes/          # Express routers
│       ├── services/        # Gemini AI, resume parsing
│       └── database/        # Schema & seed SQL
├── frontend/
│   └── src/
│       ├── components/      # Reusable UI components
│       ├── context/         # React context (auth)
│       ├── pages/           # Route pages
│       ├── services/        # Axios API calls
│       ├── utils/           # Helper functions
│       └── constants/       # App constants
└── README.md
```

---

## 🔑 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Register user |
| POST | `/api/auth/login` | No | Login |
| GET | `/api/auth/me` | Yes | Get profile |
| GET | `/api/technologies` | No | List all techs |
| GET | `/api/technologies/:slug` | No | Tech detail |
| GET | `/api/interview/questions/:tech/:level` | No | Get questions |
| GET | `/api/interview/saved` | Yes | Saved questions |
| POST | `/api/interview/save` | Yes | Save question |
| POST | `/api/interview/feedback` | Yes | AI mock feedback |
| POST | `/api/progress/save` | Yes | Save progress |
| GET | `/api/progress/latest` | Yes | Get latest progress |
| POST | `/api/resume/upload` | Yes | Upload & analyze resume |
| GET | `/api/jobs/trending` | No | Trending jobs |

---

## 🧠 AI Features

All AI features use the **Gemini Pro** model:
- **Resume Analysis** → Extract skills → Generate 10 targeted questions
- **Mock Interview** → Submit answer → Get score, strengths, improvements, ideal answer
- **Concept Explanation** → Ask about any concept → Get detailed breakdown

> AI features gracefully degrade if GEMINI_API_KEY is not set.

---

## 📝 Adding More Content

### Add More Questions
Insert directly into the `interview_questions` table:
```sql
INSERT INTO interview_questions (technology_slug, question, answer, level, category)
VALUES ('react', 'Your question?', 'The answer...', 'professional', 'hooks');
```

### Add More Technologies
```sql
INSERT INTO technologies (name, slug, description, icon, color, category, is_trending)
VALUES ('Rust', 'rust', 'Systems programming language', '🦀', '#CE422B', 'backend', TRUE);
```

---

## 🎨 Design System

- **Font**: Syne (display) + DM Sans (body) + JetBrains Mono (code)
- **Colors**: Indigo brand + Teal accent + Dark backgrounds
- **Theme**: Dark mode only

---

## 📄 License

MIT License — free to use, modify, and deploy.

---

Built with ❤️ for developers preparing for their next big interview.
```
