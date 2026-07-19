# InterviewPilot AI

AI-powered mock interview platform that turns a candidate’s resume into a personalized interview session.

Upload a PDF resume → extract and structure it → generate an AI candidate profile → start a mock interview → receive role-aware questions tailored to skills, projects, and seniority.

---

## What it does

InterviewPilot AI helps candidates practice interviews with questions grounded in their own experience, not generic templates.

**Core flow**

1. **Sign up / log in** — JWT-authenticated accounts
2. **Upload a resume (PDF)** — text extraction + ATS-style section parsing
3. **AI profile analysis** — recommended role, skills, tech stack, strengths, weak areas, interview focus topics
4. **Create an interview** — Technical / HR / Behavioral, with Easy / Medium / Hard difficulty
5. **Generate questions** — first question is generated from the AI profile snapshot and interview settings

---

## Tech stack

| Layer | Stack |
| --- | --- |
| **Frontend** | React 19, Vite 8, Tailwind CSS 4, React Router, Axios, Framer Motion |
| **Backend** | Node.js, Express 5, Joi validation, Multer, JWT + bcrypt |
| **Database** | MongoDB (Mongoose) |
| **AI** | [OpenRouter](https://openrouter.ai) chat completions (JSON-mode responses) |
| **Docs** | Swagger UI at `/api-docs` |

---

## Project structure

```text
Interview_Pilot_AI/
├── backend/
│   ├── app.js                 # Express app + route mounting
│   ├── server.js              # DB connect + listen
│   ├── config/                # MongoDB, Multer, OpenRouter client
│   ├── docs/                  # Swagger definitions
│   ├── features/
│   │   ├── ai/                # Prompts, OpenRouter calls, JSON parsers
│   │   ├── auth/              # Signup, login, current user
│   │   ├── interview/         # Create interview sessions
│   │   ├── question/          # Generate interview questions
│   │   └── resume/            # Upload, normalize, parse, analyze resumes
│   ├── middleware/            # Auth guard, validation, error handler
│   ├── models/                # User, Resume, Interview, Question, Answer
│   ├── mappers/               # Response DTOs
│   └── utils/                 # ApiError, asyncHandler, JWT helpers
└── frontend/
    └── src/                   # React app (UI still early / scaffold)
```

The backend is organized by **feature modules** (routes → controller → service → validation), with shared middleware, models, and an AI layer used by resume analysis and question generation.

---

## Prerequisites

- **Node.js** 18+ (recommended)
- **MongoDB** (local or Atlas)
- **OpenRouter API key** for resume analysis and question generation

---

## Getting started

### 1. Clone and install

```bash
git clone <your-repo-url>
cd Interview_Pilot_AI

# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configure environment

Create `backend/.env` (this file is gitignored):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/interview_pilot_ai
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_MODEL=openai/gpt-4o-mini
```

| Variable | Purpose |
| --- | --- |
| `PORT` | Backend port (default `5000`) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign access tokens |
| `JWT_EXPIRES_IN` | Token lifetime (e.g. `7d`) |
| `OPENROUTER_API_KEY` | OpenRouter API key |
| `OPENROUTER_MODEL` | Model id used for AI calls |

### 3. Run the apps

```bash
# Terminal 1 — API
cd backend
npm run dev

# Terminal 2 — UI
cd frontend
npm run dev
```

- **API:** `http://localhost:5000`
- **Swagger:** `http://localhost:5000/api-docs`
- **Frontend:** Vite default (usually `http://localhost:5173`)

---

## API overview

Base path: `/api/v1`  
Auth: `Authorization: Bearer <token>` on protected routes

### Auth

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/v1/auth/signup` | No | Register (`name`, `email`, `password` ≥ 8 chars) |
| `POST` | `/api/v1/auth/login` | No | Login → user + JWT |
| `GET` | `/api/v1/auth/me` | Yes | Current user profile |

### Resume

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/v1/resume/upload` | Yes | Multipart field `resume` (PDF, max 10MB) |

Upload pipeline:

1. Store PDF under `backend/uploads/resumes/`
2. Extract text with `pdf-parse`
3. Normalize whitespace / control characters
4. Split into ATS-style sections (summary, skills, experience, projects, education, certifications)
5. Call OpenRouter for structured `aiProfile`
6. Persist status: `UPLOADED` → `ANALYZING` → `ANALYZED` (or `FAILED`)

### Interviews

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/v1/interviews` | Yes | Create interview from an analyzed resume |

Body:

```json
{
  "resumeId": "24-char-mongo-id",
  "difficulty": "Easy | Medium | Hard",
  "interviewType": "Technical | HR | Behavioral",
  "totalQuestions": 10
}
```

`jobRole`, `experience`, and an `aiProfileSnapshot` are copied from the resume’s AI analysis so later question generation stays consistent even if the resume is re-analyzed.

### Questions

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/v1/questions/:interviewId/first` | Yes | Generate (or return existing) first question |

Each question stores topic, difficulty, expected answer, and optional hints.

---

## Domain models (high level)

| Model | Role |
| --- | --- |
| **User** | Account (name, email, hashed password) |
| **Resume** | Uploaded PDF metadata, extracted text, parsed sections, AI profile, analysis status |
| **Interview** | Session config + progress (`pending` / `in_progress` / `completed` / `abandoned`) + score/feedback |
| **Question** | One interview question with expected answer + hints |
| **Answer** | Candidate response with score, feedback, strengths, improvements *(model ready; scoring flow still evolving)* |

---

## Current status

| Area | Status |
| --- | --- |
| Auth (signup / login / me) | Implemented |
| Resume upload + AI profiling | Implemented |
| Interview session creation | Implemented |
| First AI question generation | Implemented |
| Multi-question / adaptive follow-ups | Planned |
| Answer submission + scoring | Model present; API flow incomplete |
| Full frontend product UI | Scaffold only (title screen) |
| API docs (Swagger) | Available at `/api-docs` |

---

## Development notes

- Backend scripts: `npm run dev` (nodemon on `server.js`)
- Frontend scripts: `npm run dev`, `npm run build`, `npm run preview`, `npm run lint`
- Uploaded resumes and env files are gitignored — never commit secrets or user PDFs
- AI responses are requested in **JSON object** mode and validated/parsed in `features/ai/ai.parser.js`

---

## License

Private / unpublished project unless otherwise specified.
