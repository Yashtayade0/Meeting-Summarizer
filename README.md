
# 🎙️ MeetFlow

> **Every Meeting. Perfectly Organized.**

MeetFlow is an enterprise-grade AI-powered meeting management platform that transforms audio recordings into actionable insights. Upload a meeting recording and instantly receive accurate transcripts, concise summaries, key decisions, structured minutes, and actionable tasks — all in one place.

[![Python](https://img.shields.io/badge/Python-3.10%2B-green.svg)](https://www.python.org/)
[![Next.js](https://img.shields.io/badge/Next.js-14-black.svg)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115%2B-teal.svg)](https://fastapi.tiangolo.com/)

---

## 🎬 Demo

▶️ **[Watch MeetFlow in Action](https://drive.google.com/file/d/1mLcGinWQjXeTWHxK62gPRqPR1rymwkqJ/view?usp=sharing)**

> See how MeetFlow transforms a raw audio recording into a complete, structured meeting report in minutes.

---

## 📋 Table of Contents

- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Architecture](#-architecture)
- [Getting Started](#-getting-started)
- [Configuration](#-configuration)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Deployment](#-deployment)
- [Project Structure](#-project-structure)
- [Contributing](#-contributing)
- [Troubleshooting](#-troubleshooting)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎤 **AI Transcription** | Local transcription via Faster-Whisper with GPU acceleration |
| 📝 **Smart Summarization** | Concise, structured overviews powered by Gemini 2.5 Flash |
| 📊 **Minutes of Meeting** | Professional, downloadable MOM documents |
| ✅ **Action Item Extraction** | Auto-detects tasks, owners, deadlines, and status |
| 🔍 **Smart Search** | Instantly search and filter your entire meeting history |
| 📥 **Multi-Format Support** | Accepts MP3, WAV, M4A, and MP4 (up to 100MB) |
| 🔒 **Privacy-First** | Audio transcription runs entirely on your own server |
| ⚡ **Real-Time Progress** | Live workflow timeline tracks every processing stage |
| 📱 **Responsive Design** | Seamless experience on desktop, tablet, and mobile |

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: Next.js 14 (React 18)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Hooks

### Backend
- **Framework**: FastAPI
- **Language**: Python 3.10+
- **AI Models**:
  - [Faster-Whisper](https://github.com/SYSTRAN/faster-whisper) — Local audio transcription
  - [Google Gemini 2.5 Flash](https://deepmind.google/technologies/gemini/) — Summarization (primary)
  - [Groq Llama 3.3 70B](https://groq.com/) — Summarization (fallback)
- **Database**: SQLAlchemy with SQLite (dev) / PostgreSQL (prod)
- **Async Runtime**: Uvicorn + asyncio

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Audio Processing**: FFmpeg
- **GPU Support**: CUDA 12 compatible

---

## 🏗️ Architecture

```
┌───────────────────────────────────────────────────────────────┐
│                      MeetFlow Platform                        │
├───────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌───────────────────┐          ┌──────────────────────────┐  │
│  │  Next.js Frontend │          │    FastAPI Backend       │  │
│  │  (TypeScript)     │◄────────►│    (Python 3.10+)        │  │
│  │                   │   REST   │                          │  │
│  │  -  Dashboard     │   API    │  -  Upload Handler       │  │
│  │  -  Meetings List │          │  -  Background Tasks     │  │
│  │  -  MOM Generator │          │  -  LLM Integration      │  │
│  │  -  Search        │          │  -  Database Layer       │  │
│  └───────────────────┘          └──────────────────────────┘  │
│                                          │                    │
│                                          ▼                    │
│                    ┌─────────────────────────────────┐        │
│                    │    AI Processing Pipeline       │        │
│                    ├─────────────────────────────────┤        │
│                    │                                 │        │
│                    │  1. Faster-Whisper (Local GPU)  │        │ 
│                    │     └─► Audio Transcription     │        │
│                    │                                 │        │
│                    │  2. Gemini AI / Groq            │        │
│                    │     └─► Summarization           │        │
│                    │                                 │        │
│                    │  3. JSON Parser                 │        │
│                    │     └─► Action Item Extraction  │        │
│                    └─────────────────────────────────┘        │
└───────────────────────────────────────────────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites

| Tool | Version | Download |
|------|---------|----------|
| Python | 3.10+ | [python.org](https://www.python.org/downloads/) |
| Node.js | 18+ | [nodejs.org](https://nodejs.org/) |
| Poetry | Latest | [python-poetry.org](https://python-poetry.org/) |
| FFmpeg | Any | See below |
| Git | Any | [git-scm.com](https://git-scm.com/) |

#### Quick Check

```bash
python --version   # 3.10+
node --version     # 18+
poetry --version
ffmpeg -version
```

---

### Installation

#### 1. Install Poetry

```bash
# Via pip
pip install poetry

# Or via official installer (recommended)
curl -sSL https://install.python-poetry.org | python3 -
```

#### 2. Install FFmpeg

```bash
# Windows (Chocolatey)
choco install ffmpeg

# macOS (Homebrew)
brew install ffmpeg

# Ubuntu / Debian
sudo apt update && sudo apt install ffmpeg
```

#### 3. Clone the Repository

```bash
git clone <repository-url>
cd meetflow
```

#### 4. Backend Setup

```bash
cd backend
poetry install
```

#### 5. Frontend Setup

```bash
cd frontend
npm install
```

---

## ⚙️ Configuration

### Backend — `backend/.env`

```env
# ── LLM API Keys ─────────────────────────────────────
GEMINI_API_KEY=your_gemini_api_key_here
GROQ_API_KEY=your_groq_api_key_here         # Optional fallback

# ── LLM Provider ─────────────────────────────────────
LLM_PRIMARY_PROVIDER=gemini
LLM_FALLBACK_PROVIDER=groq

# ── Whisper ──────────────────────────────────────────
WHISPER_MODEL_SIZE=small          # tiny | base | small | medium | large-v3
WHISPER_DEVICE=cuda               # cuda (GPU) or cpu
WHISPER_COMPUTE_TYPE=float16      # float16 (GPU) or int8 (CPU)

# ── Database ─────────────────────────────────────────
DATABASE_URL=sqlite:///./data/meetings.db

# ── File Upload ──────────────────────────────────────
UPLOAD_DIR=./uploads
MAX_FILE_SIZE_MB=100
```

### Frontend — `frontend/.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Free API Keys

| Provider | Model | Link | Free Tier |
|----------|-------|------|-----------|
| Google Gemini | Gemini 2.5 Flash | [Get Key →](https://aistudio.google.com/app/apikey) | 500 req/day |
| Groq | Llama 3.3 70B | [Get Key →](https://console.groq.com/keys) | 6K tokens/min |

---

## 📖 Usage

### Run Locally

**Terminal 1 — Backend:**
```bash
cd backend
poetry run uvicorn app.main:app --reload --port 8000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```

Open **http://localhost:3000** in your browser.

### Run with Docker

```bash
docker-compose up --build
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend | http://localhost:8000 |
| API Docs | http://localhost:8000/docs |

---

## 📚 API Documentation

Interactive docs are auto-generated by FastAPI:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### Key Endpoints

```http
# Upload an audio file
POST   /upload
       Content-Type: multipart/form-data
       Body: file (required), title (optional)

# List all meetings
GET    /meetings?skip=0&limit=50

# Get meeting details
GET    /meetings/{id}

# Get AI-generated summary
GET    /meetings/{id}/summary

# Get extracted action items
GET    /meetings/{id}/actions
```

---

## 🚢 Deployment

### Recommended Stack

| Component | Platform | Free Tier |
|-----------|----------|-----------|
| Backend | [Render](https://render.com) / [Railway](https://railway.app) | ✅ |
| Frontend | [Vercel](https://vercel.com) | ✅ |
| Database | [Supabase](https://supabase.com) | ✅ |

### Production Environment Variables

**Backend:**
```env
DATABASE_URL=postgresql://...
GEMINI_API_KEY=...
ALLOWED_ORIGINS=https://your-frontend.vercel.app
```

**Frontend:**
```env
NEXT_PUBLIC_API_URL=https://your-backend.render.com
```

---

## 📁 Project Structure

```
meetflow/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI entry point
│   │   ├── config.py            # App configuration
│   │   ├── database.py          # DB connection setup
│   │   ├── models.py            # ORM models
│   │   ├── schemas.py           # Pydantic schemas
│   │   ├── routers/             # API route handlers
│   │   ├── services/            # Business logic layer
│   │   ├── llm/                 # LLM integrations
│   │   └── utils/               # Utility helpers
│   ├── tests/
│   ├── pyproject.toml
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   │   ├── app/                 # Next.js pages
│   │   ├── components/          # Reusable UI components
│   │   ├── lib/                 # API client & helpers
│   │   └── types/               # TypeScript types
│   ├── package.json
│   └── Dockerfile
│
├── docker-compose.yml
├── README.md
└── QUICK_START.md
```

---

## 🤝 Contributing

Contributions are welcome! To get started:

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'feat: add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Guidelines

- Follow existing code style and naming conventions
- Write meaningful, atomic commit messages
- Add tests for any new features or bug fixes
- Update documentation when changing behavior

---

## 🛠️ Troubleshooting

**Port already in use:**
```bash
poetry run uvicorn app.main:app --reload --port 8001
```

**No GPU / CUDA errors:**
```env
WHISPER_DEVICE=cpu
WHISPER_COMPUTE_TYPE=int8
```

**More help:** See [QUICK_START.md](QUICK_START.md) or open a GitHub Issue.

---

## 🙏 Acknowledgments

- [Faster-Whisper](https://github.com/SYSTRAN/faster-whisper) — Efficient local transcription
- [Google Gemini](https://deepmind.google/technologies/gemini/) — AI summarization
- [Groq](https://groq.com/) — Ultra-fast LLM inference
- [FastAPI](https://fastapi.tiangolo.com/) — Modern Python API framework
- [Next.js](https://nextjs.org/) — Production React framework
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first styling

---

<div align="center">

Made with ❤️ by the MeetFlow Team

© 2026 MeetFlow. All rights reserved.

</div>
```
