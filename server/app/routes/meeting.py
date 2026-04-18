import time
import uuid
from fastapi import APIRouter, Depends, WebSocket, WebSocketDisconnect
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from ..db import get_db
from ..models import Meeting, AgendaItem, TranscriptChunk, AlertEvent, ActionItem
from ..schemas import CreateMeetingRequest, TranscriptChunkIn
from ..state import meeting_runtime
from ..services.agenda_parser import agenda_keywords
from ..services.drift_detector import detect_drift
from ..services.timer_engine import get_elapsed_minutes, get_time_alert_stage, build_time_message
from ..services.interruption_policy import can_speak, choose_alert
from ..services.tts_service import synthesize_text_to_audio_base64

router = APIRouter(prefix="/meeting", tags=["meeting"])

@router.post("/start")
async def start_meeting(payload: CreateMeetingRequest, db: AsyncSession = Depends(get_db)):
    meeting_id = str(uuid.uuid4())
    meeting = Meeting(id=meeting_id, title=payload.title, status="started", started_at=time.time())
    db.add(meeting)
    await db.flush()

    for idx, item in enumerate(payload.agenda):
        db.add(AgendaItem(
            meeting_id=meeting_id,
            title=item.title,
            duration_minutes=item.duration_minutes,
            expected_outcome=item.expected_outcome,
            order_index=idx,
        ))

    await db.commit()
    return {"meeting_id": meeting_id}
    return {"ok": True}