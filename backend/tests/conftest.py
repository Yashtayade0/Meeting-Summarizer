"""Shared test fixtures."""

import os
import pytest
from pathlib import Path
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

os.environ["DATABASE_URL"] = "sqlite:///./test_meetings.db"
os.environ["UPLOAD_DIR"] = "./test_uploads"
os.environ["GEMINI_API_KEY"] = "test-key"
os.environ["GROQ_API_KEY"] = "test-key"

from fastapi.testclient import TestClient
from app.main import app
from app.database import Base, engine, SessionLocal


@pytest.fixture(scope="session", autouse=True)
def setup_dirs():
    Path("./test_uploads").mkdir(exist_ok=True)
    yield
    import shutil
    if Path("./test_uploads").exists():
        shutil.rmtree("./test_uploads")
    if Path("./test_meetings.db").exists():
        os.remove("./test_meetings.db")


@pytest.fixture(autouse=True)
def reset_db():
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    yield


@pytest.fixture
def client():
    return TestClient(app)


@pytest.fixture
def sample_wav(tmp_path: Path) -> Path:
    import struct
    import wave
    wav_path = tmp_path / "test_meeting.wav"
    n_frames = 1600
    with wave.open(str(wav_path), "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(16000)
        wf.writeframes(struct.pack(f"<{n_frames}h", *([0] * n_frames)))
    return wav_path
