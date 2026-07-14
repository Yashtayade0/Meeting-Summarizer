"""Meeting CRUD + summary / action-item endpoints."""

import json
import logging

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Meeting, ActionItem
from app.schemas import (
    MeetingResponse,
    MeetingDetailResponse,
    MeetingListResponse,
    SummaryResponse,
    ActionItemResponse,
    ActionItemListResponse,
)

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/meetings", tags=["meetings"])


def _get_meeting_or_404(meeting_id: str, db: Session) -> Meeting:
    meeting = db.query(Meeting).filter(Meeting.id == meeting_id).first()
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found.")
    return meeting


@router.get("", response_model=MeetingListResponse)
def list_meetings(skip: int = 0, limit: int = 20, db: Session = Depends(get_db)):
    total = db.query(Meeting).count()
    meetings = (
        db.query(Meeting)
        .order_by(Meeting.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )
    return MeetingListResponse(
        meetings=[MeetingResponse.model_validate(m) for m in meetings],
        total=total,
    )


@router.get("/{meeting_id}", response_model=MeetingDetailResponse)
def get_meeting(meeting_id: str, db: Session = Depends(get_db)):
    meeting = _get_meeting_or_404(meeting_id, db)
    return MeetingDetailResponse.model_validate(meeting)


@router.get("/{meeting_id}/summary", response_model=SummaryResponse)
def get_summary(meeting_id: str, db: Session = Depends(get_db)):
    meeting = _get_meeting_or_404(meeting_id, db)

    decisions = []
    if meeting.summary_decisions:
        try:
            decisions = json.loads(meeting.summary_decisions)
        except json.JSONDecodeError:
            decisions = []

    actions = (
        db.query(ActionItem).filter(ActionItem.meeting_id == meeting_id).all()
    )

    return SummaryResponse(
        overview=meeting.summary_overview,
        decisions=decisions,
        action_items=[ActionItemResponse.model_validate(a) for a in actions],
    )


@router.get("/{meeting_id}/actions", response_model=ActionItemListResponse)
def get_actions(meeting_id: str, db: Session = Depends(get_db)):
    _get_meeting_or_404(meeting_id, db)
    actions = (
        db.query(ActionItem).filter(ActionItem.meeting_id == meeting_id).all()
    )
    return ActionItemListResponse(
        actions=[ActionItemResponse.model_validate(a) for a in actions],
    )
