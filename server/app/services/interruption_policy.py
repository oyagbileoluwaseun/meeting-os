import time

COOLDOWN_SECONDS = 20

PRIORITY = {
    "time_120": 4,
    "time_100": 3,
    "drift": 2,
    "time_80": 1,
}


def can_speak(last_spoken_alert_ts: float) -> bool:
    return (time.time() - last_spoken_alert_ts) >= COOLDOWN_SECONDS


def choose_alert(candidates: list[dict]) -> dict | None:
    if not candidates:
        return None
    ordered = sorted(candidates, key=lambda x: PRIORITY.get(x["type"], 0), reverse=True)
    return ordered[0]