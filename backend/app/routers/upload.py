"""Upload router — POST /upload."""

import logging
from pathlib import Path

from fastapi import APIRouter, UploadFile, File, Form, BackgroundTasks, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Meeting, MeetingStatus
from app.schemas import UploadResponse
from app.utils.file_utils import validate_audio_file, save_upload
from app.services.pipeline import process_meeting

logger = logging.getLogger(__name__)
router = APIRouter(tags=["upload"])


@router.post("/upload", response_model=UploadResponse, status_code=202)
async def upload_audio(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...),
    title: str = Form(default=""),
    db: Session = Depends(get_db),
):
    """Accept an audio file and queue it for transcription + summarisation."""
    validate_audio_file(file)

    saved_name, file_path = await save_upload(file)

    if not title.strip():
        title = Path(file.filename).stem

    meeting = Meeting(
        title=title,
        filename=file.filename,
        file_path=file_path,
        status=MeetingStatus.TRANSCRIBING.value,
    )
    db.add(meeting)
    db.commit()
    db.refresh(meeting)

    logger.info("Meeting %s created — queuing pipeline.", meeting.id)
    background_tasks.add_task(process_meeting, meeting.id)

    return UploadResponse(
        id=meeting.id,
        title=meeting.title,
        status=meeting.status,
        created_at=meeting.created_at,
    )
