"""Background pipeline: transcribe -> summarise -> store results."""

import asyncio
import json
import logging

from app.database import SessionLocal
from app.models import Meeting, ActionItem, MeetingStatus
from app.services.transcription import transcribe_audio
from app.services.summarization import generate_summary
from app.services.action_parser import parse_summary_response

logger = logging.getLogger(__name__)


def _update_status(meeting_id: str, status: str, error_message: str = None, **extra):
    """Open a fresh session, update a meeting, commit."""
    db = SessionLocal()
    try:
        meeting = db.query(Meeting).filter(Meeting.id == meeting_id).first()
        if not meeting:
            return
        meeting.status = status
        if error_message is not None:
            meeting.error_message = error_message
        for k, v in extra.items():
            setattr(meeting, k, v)
        db.commit()
    finally:
        db.close()


def process_meeting(meeting_id: str) -> None:
    """Full pipeline executed as a FastAPI BackgroundTask."""
    logger.info("Pipeline started for meeting %s", meeting_id)

    # Get file path
    db = SessionLocal()
    try:
        meeting = db.query(Meeting).filter(Meeting.id == meeting_id).first()
        if not meeting:
            logger.error("Meeting %s not found.", meeting_id)
            return
        file_path = meeting.file_path
    finally:
        db.close()

    # 1. Transcribe
    try:
        _update_status(meeting_id, MeetingStatus.TRANSCRIBING.value)
        transcript = transcribe_audio(file_path)
        _update_status(meeting_id, MeetingStatus.SUMMARIZING.value, transcript=transcript)
        logger.info("Transcription done for %s", meeting_id)
    except Exception as exc:
        logger.exception("Transcription failed for %s", meeting_id)
        _update_status(meeting_id, MeetingStatus.ERROR.value, error_message=str(exc))
        return

    # 2. Summarise
    try:
        raw_summary = asyncio.run(generate_summary(transcript))
        logger.info("Summarisation done for %s", meeting_id)
    except Exception as exc:
        logger.exception("Summarisation failed for %s", meeting_id)
        _update_status(meeting_id, MeetingStatus.ERROR.value, error_message=str(exc))
        return

    # 3. Parse + store
    try:
        parsed = parse_summary_response(raw_summary)
        db = SessionLocal()
        try:
            meeting = db.query(Meeting).filter(Meeting.id == meeting_id).first()
            meeting.summary_overview = parsed["overview"]
            meeting.summary_decisions = json.dumps(parsed["decisions"])
            meeting.status = MeetingStatus.DONE.value
            meeting.error_message = None

            for ai in parsed["action_items"]:
                db.add(ActionItem(
                    meeting_id=meeting_id,
                    task=ai["task"],
                    owner=ai["owner"],
                    deadline=ai["deadline"],
                    status=ai["status"],
                ))
            db.commit()
            logger.info("Pipeline complete for %s", meeting_id)
        finally:
            db.close()
    except Exception as exc:
        logger.exception("Parsing/storage failed for %s", meeting_id)
        _update_status(meeting_id, MeetingStatus.ERROR.value, error_message=str(exc))
