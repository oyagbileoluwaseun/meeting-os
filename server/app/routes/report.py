from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func

from ..db import get_db
from ..models import AgendaItem, ActionItem
from ..state import meeting_runtime
from ..services.report_service import compute_efficiency_report
from ..services.slack_service import send_slack_summary

router = APIRouter(prefix="/report", tags=["report"])

@router.get("/{meeting_id}")
async def get_report(meeting_id: str, db: AsyncSession = Depends(get_db)):
    agenda_count = (await db.execute(select(func.count()).select_from(AgendaItem).where(AgendaItem.meeting_id == meeting_id))).scalar_one()
    action_count = (await db.execute(select(func.count()).select_from(ActionItem).where(ActionItem.meeting_id == meeting_id))).scalar_one()
    runtime = meeting_runtime[meeting_id]
    return compute_efficiency_report(runtime, agenda_count, action_count)

@router.post("/{meeting_id}/slack")
async def send_report_to_slack(meeting_id: str, db: AsyncSession = Depends(get_db)):
    agenda_count = (await db.execute(select(func.count()).select_from(AgendaItem).where(AgendaItem.meeting_id == meeting_id))).scalar_one()
    action_count = (await db.execute(select(func.count()).select_from(ActionItem).where(ActionItem.meeting_id == meeting_id))).scalar_one()
    runtime = meeting_runtime[meeting_id]
    report = compute_efficiency_report(runtime, agenda_count, action_count)
    text = (
        f"MeetingOS Report\n"
        f"Efficiency Score: {report['efficiency_score']}\n"
        f"Agenda Adherence: {report['agenda_adherence']}%\n"
        f"Time Adherence: {report['time_adherence']}%\n"
        f"Suggestions: {' | '.join(report['suggestions'])}"
    )
    return await send_slack_summary(text)