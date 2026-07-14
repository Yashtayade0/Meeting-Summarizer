# ⚡ MeetFlow - Quick Start

## 🎯 Run in 2 Steps

### Step 1: Start Backend
```bash
cd backend
poetry install
poetry run uvicorn app.main:app --reload --port 8000
```

### Step 2: Start Frontend
```bash
cd frontend
npm install
npm run dev
```

### Step 3: Open Browser
```
http://localhost:3000
```

---

## 📋 Prerequisites Checklist

- [ ] Python 3.10+ installed
- [ ] Node.js 18+ installed
- [ ] Poetry installed (`pip install poetry`)
- [ ] ffmpeg installed (for audio processing)

---

## 🔧 First Time Setup

### Install Poetry
```bash
pip install poetry
```

### Install ffmpeg
```bash
# Windows
choco install ffmpeg

# macOS
brew install ffmpeg
```

---

## 🌐 Access Points

| Service | URL | Description |
|---------|-----|-------------|
| **Frontend** | http://localhost:3000 | Main application |
| **Backend API** | http://localhost:8000 | API server |
| **API Docs** | http://localhost:8000/docs | Interactive API documentation |
| **Health Check** | http://localhost:8000/health | Backend status |

---

## 🐛 Quick Troubleshooting

### Backend won't start?
```bash
# Check Python version
python --version  # Should be 3.10+

# Reinstall dependencies
cd backend
poetry install --no-cache
```

### Frontend won't start?
```bash
# Clear cache and reinstall
cd frontend
rm -rf node_modules .next
npm install
```

### Port already in use?
```bash
# Backend - use different port
poetry run uvicorn app.main:app --reload --port 8001

# Update frontend/.env.local
NEXT_PUBLIC_API_URL=http://localhost:8001
```

---

## 📦 What's Running?

### Backend (Port 8000)
- FastAPI server
- Whisper AI (transcription)
- Gemini AI (summarization)
- SQLite database
- File upload handler

### Frontend (Port 3000)
- Next.js 14 application
- React 18 with TypeScript
- Tailwind CSS styling
- Lucide React icons

---

## ✅ Verify Installation

### Test Backend
```bash
curl http://localhost:8000/health
# Should return: {"status":"ok"}
```

### Test Frontend
Open http://localhost:3000 - you should see the MeetFlow homepage!

---

## 🚀 Ready to Use!

1. **Upload** a meeting audio file (MP3, WAV, M4A, MP4)
2. **Watch** the processing workflow
3. **View** transcript, summary, and action items

---

## 📚 More Information

- **Complete Guide**: See `RUN_GUIDE.md`
- **Design System**: See `DESIGN_SYSTEM.md`
- **Redesign Details**: See `REDESIGN.md`
- **Before/After**: See `BEFORE_AFTER.md`

---

**Need help?** Check the full `RUN_GUIDE.md` for detailed troubleshooting!
