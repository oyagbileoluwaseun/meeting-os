import base64

# Replace this stub with Gradium TTS when ready.
# For hackathon reliability, keep a fallback text-first mode.

def synthesize_text_to_audio_base64(text: str) -> str:
    # Placeholder returns base64-encoded plain text bytes.
    # Frontend can speak via browser speechSynthesis fallback.
    return base64.b64encode(text.encode("utf-8")).decode("utf-8")