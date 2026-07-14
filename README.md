# 🎙️ MeetFlow

> **Every Meeting. Perfectly Organized.**

MeetFlow is an enterprise-grade AI-powered meeting management platform that transforms audio recordings into actionable insights. Upload a meeting recording and instantly receive accurate transcripts, concise summaries, key decisions, structured minutes, and actionable tasks—all in one place.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Python](https://img.shields.io/badge/Python-3.10%2B-green.svg)](https://www.python.org/)
[![Next.js](https://img.shields.io/badge/Next.js-14-black.svg)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115%2B-teal.svg)](https://fastapi.tiangolo.com/)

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
- [License](#-license)

---

## ✨ Features

### Core Capabilities

- **🎤 AI-Powered Transcription** - Local transcription using Whisper AI (Faster-Whisper) with GPU acceleration support
- **📝 Intelligent Summarization** - Powered by Gemini AI for concise, structured meeting overviews
- **📊 Minutes of Meeting (MOM)** - Professional, downloadable/printable meeting minutes in structured format
- **✅ Action Item Extraction** - Automatically identifies tasks, owners, deadlines, and status
- **🔍 Smart Search** - Quick search and filter through meeting history
- **📥 Multi-Format Support** - Accepts MP3, WAV, M4A, and MP4 files up to 100MB
- **🔒 Privacy-First** - Audio transcription happens locally on your server
- **⚡ Real-Time Processing** - Live progress tracking with visual workflow timeline
- **📱 Responsive Design** - Seamless experience across desktop, tablet, and mobile devices

### User Experience

- **Modern SaaS Interface** - Clean, professional design inspired by Linear, Notion, and Stripe
- **Workflow Visualization** - Track processing stages in real-time
- **Copy & Export** - Download transcripts and MOM documents
- **Status Tracking** - Visual indicators for processing, complete, and error states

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
  - Faster-Whisper (Transcription)
  - Google Gemini 2.5 Flash (Summarization)
  - Groq Llama 3.3 70B (Fallback)
- **Database**: SQLAlchemy (SQLite/PostgreSQL)
- **Async**: Uvicorn with asyncio

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Database**: SQLite (Development), PostgreSQL (Production)
- **Audio Processing**: FFmpeg
- **GPU Support**: CUDA 12 compatible

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      MeetFlow Platform                       │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────┐          ┌──────────────────────────┐  │
│  │  Next.js Frontend│          │    FastAPI Backend       │  │
│  │  (TypeScript)    │◄────────►│    (Python 3.10+)        │  │
│  │                  │   REST   │                          │  │
│  │  • Dashboard     │   API    │  • Upload Handler        │  │
│  │  • Meetings List │          │  • Background Tasks      │  │
│  │  • MOM Generator │          │  • LLM Integration       │  │
│  │  • Search        │          │  • Database Layer        │  │
│  └─────────────────┘          └──────────────────────────┘  │
│                                          │                    │
│                                          ▼                    │
│                    ┌─────────────────────────────────┐       │
│                    │    AI Processing Pipeline       │       │
│                    ├─────────────────────────────────┤       │
│                    │                                 │       │
│                    │  1. Faster-Whisper (Local GPU)  │       │
│                    │     └─► Audio Transcription     │       │
│                    │                                 │       │
│                    │  2. Gemini AI / Groq            │       │
│                    │     └─► Summarization           │       │
│                    │                                 │       │
│                    │  3. JSON Parser                 │       │
│                    │     └─► Action Item Extraction  │       │
│                    └─────────────────────────────────┘       │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites

Before installation, ensure you have:

- **Python 3.10 or higher** ([Download](https://www.python.org/downloads/))
- **Node.js 18 or higher** ([Download](https://nodejs.org/))
- **Poetry** (Python dependency manager)
- **FFmpeg** (Audio processing)
- **Git** (Version control)

#### Quick Prerequisites Check

```bash
# Check Python version
python --version  # Should be 3.10+

# Check Node.js version
node --version    # Should be 18+

# Check Poetry
poetry --version

# Check FFmpeg
ffmpeg -version
```

### Installation

#### 1. Install Poetry (if not already installed)

```bash
# Using pip
pip install poetry

# Or using official installer (recommended)
curl -sSL https://install.python-poetry.org | python3 -
```

#### 2. Install FFmpeg

```bash
# Windows (using Chocolatey)
choco install ffmpeg

# macOS (using Homebrew)
brew install ffmpeg

# Ubuntu/Debian
sudo apt update && sudo apt install ffmpeg
```

#### 3. Clone Repository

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

### Backend Configuration

Create a `.env` file in the `backend` directory:

```env
# ── LLM API Keys (Required) ──────────────────────────
GEMINI_API_KEY=your_gemini_api_key_here

# Optional: Fallback LLM providers
GROQ_API_KEY=your_groq_api_key_here

# ── LLM Provider Selection ──────────────────────────
LLM_PRIMARY_PROVIDER=gemini
LLM_FALLBACK_PROVIDER=groq

# ── Whisper Configuration ────────────────────────────
WHISPER_MODEL_SIZE=small          # tiny|base|small|medium|large-v3
WHISPER_DEVICE=cuda               # cuda (GPU) or cpu
WHISPER_COMPUTE_TYPE=float16      # float16 (GPU) or int8 (CPU)

# ── Database ─────────────────────────────────────────
DATABASE_URL=sqlite:///./data/meetings.db

# ── File Upload ──────────────────────────────────────
UPLOAD_DIR=./uploads
MAX_FILE_SIZE_MB=100
```

### Get Free API Keys

| Provider | Model | Get Key | Free Tier |
|----------|-------|---------|-----------|
| **Google Gemini** | Gemini 2.5 Flash | [Get Key](https://aistudio.google.com/app/apikey) | 500 req/day |
| **Groq** | Llama 3.3 70B | [Get Key](https://console.groq.com/keys) | 6K tokens/min |

### Frontend Configuration

Create a `.env.local` file in the `frontend` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

## 📖 Usage

### Starting the Application

**Terminal 1 - Backend:**
```bash
cd backend
poetry run uvicorn app.main:app --reload --port 8000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Open your browser: **http://localhost:3000**

### Using Docker

```bash
docker-compose up --build
```

Services:
- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- API Docs: http://localhost:8000/docs

---

## 📚 API Documentation

### Interactive Documentation

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### Key Endpoints

#### Upload Audio
```http
POST /upload
Content-Type: multipart/form-data

Parameters:
  - file: Audio file (required)
  - title: Meeting title (optional)
```

#### Get Meetings
```http
GET /meetings?skip=0&limit=50
```

#### Get Meeting Details
```http
GET /meetings/{id}
```

#### Get Summary
```http
GET /meetings/{id}/summary
```

#### Get Action Items
```http
GET /meetings/{id}/actions
```

---

## 🚢 Deployment

### Recommended Platforms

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
├── backend/                      # Python FastAPI backend
│   ├── app/
│   │   ├── main.py              # FastAPI application
│   │   ├── config.py            # Configuration
│   │   ├── database.py          # Database setup
│   │   ├── models.py            # ORM models
│   │   ├── schemas.py           # Pydantic schemas
│   │   ├── routers/             # API endpoints
│   │   ├── services/            # Business logic
│   │   ├── llm/                 # LLM integration
│   │   └── utils/               # Utilities
│   ├── tests/                   # Tests
│   ├── pyproject.toml           # Dependencies
│   └── Dockerfile
│
├── frontend/                     # Next.js frontend
│   ├── src/
│   │   ├── app/                 # Pages
│   │   ├── components/          # Components
│   │   ├── lib/                 # API client
│   │   └── types/               # Types
│   ├── package.json
│   └── Dockerfile
│
├── docker-compose.yml
├── README.md
└── QUICK_START.md
```

---

## 🤝 Contributing

We welcome contributions! Here's how:

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

### Development Guidelines

- Follow existing code style
- Write meaningful commit messages
- Add tests for new features
- Update documentation

---

## 📄 License

This project is licensed under the **MIT License**.

```
MIT License - Copyright (c) 2026 MeetFlow

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software.
```

---

## 💼 Support

### Getting Help

- **Quick Start**: See [QUICK_START.md](QUICK_START.md)
- **API Docs**: http://localhost:8000/docs
- **Issues**: Report bugs via GitHub Issues

### Troubleshooting

**Backend port in use:**
```bash
poetry run uvicorn app.main:app --reload --port 8001
```

**GPU errors:**
```env
WHISPER_DEVICE=cpu
WHISPER_COMPUTE_TYPE=int8
```

---

## 🙏 Acknowledgments

- **Faster-Whisper** - Efficient Whisper implementation
- **Google Gemini** - AI summarization
- **FastAPI** - Modern Python framework
- **Next.js** - React production framework
- **Tailwind CSS** - Utility-first CSS

---

<div align="center">

Made with ❤️ by the MeetFlow Team

© 2026 MeetFlow. All rights reserved.

</div>
