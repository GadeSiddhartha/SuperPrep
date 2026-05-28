# ⚡ SuperPrep — AI Career Preparation Platform

SuperPrep is a comprehensive, full-stack AI-powered developer career preparation platform. Designed to help software engineers land their dream jobs, SuperPrep provides the tools to practice technical interviews, follow curated tech roadmaps, deeply analyze your resume, and track your learning progress over time. 

Powered by the state-of-the-art **Google Gemini AI**, the platform offers personalized feedback, generates highly relevant interview questions, and provides actionable insights based on your unique profile and resume.

---

## 🎯 General Information

- **Goal**: To bridge the gap between learning a technology and being interview-ready by simulating real-world technical assessments.
- **Target Audience**: Software Engineers, Web Developers, students, and professionals looking to level up their technical interview skills.
- **Core Value**: Combines robust traditional study roadmaps with generative AI to provide a personalized, dynamic, and responsive learning experience.

---

## ✨ Key Features

### 🔐 Secure & Seamless Access
- **JWT Authentication**: Robust user registration, login, and secure session management.
- **Personalized Dashboard**: View your core statistics, daily goals, continue learning paths, and discover trending jobs tailored to you.

### 🧠 AI-Powered Interview Prep
- **Mock Interviews with AI**: Practice answering technical questions and receive real-time, constructive feedback on your responses from Gemini AI.
- **Question Generation**: AI analyzes your selected tech stack to generate challenging and relevant questions.
- **Concept Explanations**: Ask about complex programming concepts and receive detailed, easy-to-understand breakdowns.
- **Saved Questions Repository**: Bookmark difficult questions to review them later.

### 📄 Intelligent Resume Analyzer
- **Skill Extraction**: Upload your PDF/DOCX resume, and the system will automatically extract your core skills and technologies.
- **Personalized Questioning**: Based on the extracted skills, SuperPrep generates personalized interview questions that target your specific background, preparing you for exactly what recruiters will ask.

### 💻 Expansive Technology Hub
- **20+ Dedicated Technology Pages**: Deep dive into React, Node.js, Python, Rust, and more.
- **Curated Roadmaps**: Follow step-by-step guides to master new technologies.
- **Resource Aggregation**: Access the best articles, documentation, and videos for each tech stack.

### 📈 Gamified Progress Tracking
- **Daily Streaks**: Stay motivated by maintaining a daily learning streak.
- **Progress Milestones**: Track your completion rate across different technologies and interview modules.

---

## 🛠 Tech Stack Overview

| Layer | Technology | Description |
|-------|-----------|-------------|
| **Frontend** | React 18, Vite, Tailwind CSS | Lightning-fast, modern UI with a sleek dark mode. |
| **Backend** | Node.js, Express.js | Scalable REST API handling heavy lifting and logic. |
| **Database** | MySQL (PlanetScale) | Highly available, serverless relational database. |
| **Auth** | JWT + bcryptjs | Secure, stateless authentication. |
| **AI Integration** | Google Gemini API | Powers all generative text, feedback, and parsing. |
| **File Parsing** | pdf-parse + mammoth | Used to read uploaded resumes safely and efficiently. |

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js (v18 or higher)
- MySQL (v8 or higher, local instance or PlanetScale account)
- Google Gemini API key (Grab one for free at [ai.google.dev](https://ai.google.dev))

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/GadeSiddhartha/SuperPrep.git
cd SuperPrep

# Install root concurrently wrapper
npm install

# Install backend & frontend dependencies
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure Environment Variables

**Backend (`backend/.env`)**:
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

**Frontend (`frontend/.env`)**:
```env
VITE_API_URL=http://localhost:5000
```

### 3. Setup the Database

```bash
# Create the local database
mysql -u root -p -e "CREATE DATABASE superprep;"

# Run migrations to create tables
cd backend && npm run db:migrate

# Seed the database with initial tech and questions
npm run db:seed
```

### 4. Fire It Up

```bash
# From the root directory — runs both frontend and backend concurrently
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser and start preparing! 🎉

---

## 🌐 Deployment Guidelines

- **Frontend (Vercel)**: Import the repository, set the root directory to `frontend`, and configure the `VITE_API_URL` environment variable to point to your deployed backend.
- **Backend (Render/Railway)**: Connect your repository, set the root directory to `backend`, use `npm start` as the start command, and populate all required environment variables from your `.env` file.
- **Database (PlanetScale/Aiven)**: Create a remote MySQL instance, copy the connection string into your backend environment variables, and run `npm run db:migrate` followed by `npm run db:seed`.

---

## 📄 License

This project is licensed under the MIT License — you are free to use, modify, and deploy it as you see fit.

---

*Built with ❤️ for developers preparing for their next big career move.*
