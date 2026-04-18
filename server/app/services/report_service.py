def compute_efficiency_report(runtime: dict, agenda_count: int, action_count: int):
    checks = runtime["agenda_similarity_checks"] or 1
    adherence = int((runtime["agenda_similarity_hits"] / checks) * 100)
    time_adherence = 80
    decisions = runtime.get("decisions", 0)
    actions = action_count

    score = int(
        0.30 * adherence +
        0.25 * time_adherence +
        0.20 * 100 +
        0.15 * min(decisions * 20, 100) +
        0.10 * min(actions * 20, 100)
    )

    suggestions = [
        "Reduce topic switching by parking unrelated discussions.",
        "Set clearer outcomes for each agenda item before the meeting.",
        "Close each topic with an owner and next step."
    ]

    return {
        "efficiency_score": score,
        "agenda_adherence": adherence,
        "time_adherence": time_adherence,
        "decisions": decisions,
        "actions": actions,
        "suggestions": suggestions,
    }