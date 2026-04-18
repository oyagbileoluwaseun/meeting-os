import time

def get_elapsed_minutes(started_at: float) -> float:
    return max((time.time() - started_at) / 60.0, 0)


def get_time_alert_stage(elapsed_minutes: float, allocated_minutes: int, fired: set):
    if allocated_minutes <= 0:
        return None

    thresholds = [
        (0.8, "80"),
        (1.0, "100"),
        (1.2, "120"),
    ]

    ratio = elapsed_minutes / allocated_minutes

    for threshold, label in thresholds:
        if ratio >= threshold and label not in fired:
            return label
    return None


def build_time_message(stage: str) -> str:
    if stage == "80":
        return "Time alert: two minutes remaining for this topic."
    if stage == "100":
        return "Time alert: allocated time for this topic has been reached."
    if stage == "120":
        return "Time alert: this topic is now overrunning."
    return "Time alert."