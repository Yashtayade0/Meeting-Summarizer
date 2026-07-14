"""File validation and storage utilities."""

import uuid
import logging
from pathlib import Path

from fastapi import UploadFile, HTTPException

from app.config import settings

logger = logging.getLogger(__name__)

ALLOWED_EXTENSIONS = {".mp3", ".wav", ".m4a"}


def validate_audio_file(file: UploadFile) -> None:
    """Validate file extension and size."""
    if not file.filename:
        raise HTTPException(status_code=400, detail="No filename provided.")

    ext = Path(file.filename).suffix.lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file type '{ext}'. Allowed: {', '.join(ALLOWED_EXTENSIONS)}",
        )

    if file.size and file.size > settings.max_file_size_mb * 1024 * 1024:
        raise HTTPException(
            status_code=400,
            detail=f"File exceeds maximum size of {settings.max_file_size_mb} MB.",
        )


async def save_upload(file: UploadFile) -> tuple[str, str]:
    """Save an uploaded file to disk. Returns (saved_filename, absolute_path)."""
    upload_dir = Path(settings.upload_dir)
    upload_dir.mkdir(parents=True, exist_ok=True)

    ext = Path(file.filename).suffix.lower()
    saved_name = f"{uuid.uuid4()}{ext}"
    dest = upload_dir / saved_name

    logger.info("Saving upload -> %s", dest)
    content = await file.read()

    if len(content) > settings.max_file_size_mb * 1024 * 1024:
        raise HTTPException(
            status_code=400,
            detail=f"File exceeds maximum size of {settings.max_file_size_mb} MB.",
        )

    with open(dest, "wb") as f:
        f.write(content)

    return saved_name, str(dest.resolve())
