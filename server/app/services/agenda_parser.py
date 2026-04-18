from typing import List, Dict

def normalize_text(text: str) -> str:
    return " ".join(text.lower().strip().split())

def agenda_keywords(agenda_items: List[Dict]) -> List[Dict]:
    enriched = []
    for item in agenda_items:
        combined = f"{item['title']} {item.get('expected_outcome', '')}".lower()
        words = [w.strip('.,!?') for w in combined.split() if len(w) > 3]
        enriched.append({
            **item,
            "keywords": list(set(words))
        })
    return enriched