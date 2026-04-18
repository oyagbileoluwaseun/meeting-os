from pydantic import BaseModel
from typing import List, Optional

class AgendaItemIn(BaseModel):
    title: str
    duration_minutes: int
    expected_outcome: Optional[str] = None

class CreateMeetingRequest(BaseModel):
    title: str
    agenda: List[AgendaItemIn]

class TranscriptChunkIn(BaseModel):
    speaker: str
    text: str
    timestamp: float

class EndMeetingResponse(BaseModel):
    meeting_id: str
    efficiency_score: int
    agenda_adherence: int
    time_adherence: int
    decisions: int
    actions: int
    suggestions: List[str]