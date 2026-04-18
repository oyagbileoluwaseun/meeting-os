import os
import httpx

SLACK_WEBHOOK_URL = os.getenv("SLACK_WEBHOOK_URL")

async def send_slack_summary(text: str):
    if not SLACK_WEBHOOK_URL:
        return {"sent": False, "reason": "Missing webhook"}
    async with httpx.AsyncClient() as client:
        resp = await client.post(SLACK_WEBHOOK_URL, json={"text": text})
        return {"sent": resp.status_code < 300, "status": resp.status_code}