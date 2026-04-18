from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .db import engine, Base
from .routes.agenda import router as agenda_router
from .routes.meeting import router as meeting_router
from .routes.report import router as report_router

app = FastAPI(title="MeetingOS API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def on_startup():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

@app.get("/")
async def root():
    return {"message": "MeetingOS API running"}

app.include_router(agenda_router)
app.include_router(meeting_router)
app.include_router(report_router)