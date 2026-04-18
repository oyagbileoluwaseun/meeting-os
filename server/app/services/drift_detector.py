from typing import Dict, List, Tuple

def simple_similarity(chunk_text: str, agenda_item: Dict) -> float:
    chunk_words = set(chunk_text.lower().split())
    agenda_words = set(agenda_item.get("keywords", []))
    if not agenda_words:
        return 0.0
    overlap = len(chunk_words.intersection(agenda_words))
    return overlap / max(len(agenda_words), 1)


def detect_drift(chunk_text: str, current_item: Dict, all_items: List[Dict]) -> Tuple[bool, float, str]:
    current_score = simple_similarity(chunk_text, current_item)
    best_item = current_item
    best_score = current_score

    for item in all_items:
        score = simple_similarity(chunk_text, item)
        if score > best_score:
            best_score = score
            best_item = item

    drift = best_item["title"] != current_item["title"] and best_score > current_score
    return drift, current_score, best_item["title"]