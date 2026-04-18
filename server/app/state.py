from collections import defaultdict, deque

meeting_runtime = defaultdict(lambda: {
    "connections": set(),
    "drift_window": deque(maxlen=3),
    "last_spoken_alert_ts": 0.0,
    "time_alerts_fired": set(),
    "transcript_buffer": [],
    "decisions": 0,
    "agenda_similarity_hits": 0,
    "agenda_similarity_checks": 0,
})