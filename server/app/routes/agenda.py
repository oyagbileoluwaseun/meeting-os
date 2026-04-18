from fastapi import APIRouter

router = APIRouter(prefix="/agenda", tags=["agenda"])

@router.get("/health")
async def health():
    return {"ok": True}