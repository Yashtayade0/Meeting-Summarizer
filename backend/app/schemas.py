from datetime import datetime
from typing import Optional, List

from pydantic import BaseModel


# ── Request schemas ──────────────────────────────────────────────────

class MeetingCreate(BaseModel):
    title: Optional[str] = None


# ── Response schemas ─────────────────────────────────────────────────

class MeetingResponse(BaseModel):
    id: str
    title: str
    filename: str
    status: str
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class MeetingDetailResponse(MeetingResponse):
    transcript: Optional[str] = None
    summary_overview: Optional[str] = None
    summary_decisions: Optional[str] = None
    error_message: Optional[str] = None


class MeetingListResponse(BaseModel):
    meetings: List[MeetingResponse]
    total: int


class ActionItemResponse(BaseModel):
    id: str
    task: str
    owner: Optional[str] = None
    deadline: Optional[str] = None
    status: str

    model_config = {"from_attributes": True}


class ActionItemListResponse(BaseModel):
    actions: List[ActionItemResponse]


class SummaryResponse(BaseModel):
    overview: Optional[str] = None
    decisions: Optional[List[str]] = None
    action_items: List[ActionItemResponse] = []


class UploadResponse(BaseModel):
    id: str
    title: str
    status: str
    created_at: datetime


class ErrorResponse(BaseModel):
    detail: str
