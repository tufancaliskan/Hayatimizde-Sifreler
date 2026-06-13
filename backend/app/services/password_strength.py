"""
Password strength scoring and brute-force time estimation.

Uses charset analysis and keyspace = charset^n. Crack time assumes an attacker
tries half the keyspace on average at GUESSES_PER_SECOND.
"""

import re

from app.config import GUESSES_PER_SECOND

# Character class detection patterns
_HAS_LOWER = re.compile(r"[a-z]")
_HAS_UPPER = re.compile(r"[A-Z]")
_HAS_DIGIT = re.compile(r"\d")
_HAS_SYMBOL = re.compile(r"[^a-zA-Z0-9\s]")


def _charset_size(password: str) -> int:
    """Estimate alphabet size from character classes present in the password."""
    size = 0
    if _HAS_LOWER.search(password):
        size += 26
    if _HAS_UPPER.search(password):
        size += 26
    if _HAS_DIGIT.search(password):
        size += 10
    if _HAS_SYMBOL.search(password):
        size += 32  # common punctuation/symbols
    return max(size, 1)


def _score_password(password: str) -> tuple[int, str, list[str]]:
    """
    Compute a 0–100 score and strength label with actionable feedback.
    """
    feedback: list[str] = []
    score = 0

    if not password:
        return 0, "very_weak", ["Şifre boş olamaz."]

    length = len(password)
    if length >= 8:
        score += 20
    else:
        feedback.append("En az 8 karakter kullanın.")
    if length >= 12:
        score += 15
    if length >= 16:
        score += 10

    if _HAS_LOWER.search(password):
        score += 10
    else:
        feedback.append("Küçük harf ekleyin (a–z).")
    if _HAS_UPPER.search(password):
        score += 10
    else:
        feedback.append("Büyük harf ekleyin (A–Z).")
    if _HAS_DIGIT.search(password):
        score += 10
    else:
        feedback.append("Rakam ekleyin (0–9).")
    if _HAS_SYMBOL.search(password):
        score += 15
    else:
        feedback.append("Özel karakter ekleyin (!@#$…).")

    # Penalize common patterns
    if password.lower() in {"password", "123456", "qwerty", "admin", "letmein"}:
        score = min(score, 15)
        feedback.append("Bu şifre çok yaygın — farklı bir kombinasyon seçin.")

    score = min(score, 100)

    if score < 25:
        label = "very_weak"
    elif score < 45:
        label = "weak"
    elif score < 65:
        label = "fair"
    elif score < 85:
        label = "strong"
    else:
        label = "very_strong"

    if not feedback:
        feedback.append("Güçlü bir şifre profili — böyle devam edin!")

    return score, label, feedback


def _format_duration(seconds: float) -> str:
    """Convert seconds into a human-readable Turkish duration string."""
    if seconds <= 0:
        return "anında"
    if seconds < 1:
        ms = seconds * 1000
        if ms < 1:
            return "anında"
        return f"{ms:.0f} milisaniye"
    if seconds < 60:
        return f"{seconds:.1f} saniye"
    minutes = seconds / 60
    if minutes < 60:
        return f"{minutes:.1f} dakika"
    hours = minutes / 60
    if hours < 24:
        return f"{hours:.1f} saat"
    days = hours / 24
    if days < 365:
        return f"{days:.1f} gün"
    years = days / 365.25
    if years < 1_000_000:
        return f"{years:.1f} yıl"
    if years < 1_000_000_000:
        return f"{years / 1_000_000:.1f} milyon yıl"
    return f"{years / 1_000_000_000:.1f} milyar yıl"


def analyze_password(password: str) -> dict:
    """
    Full analysis: strength, keyspace, and average-case crack time.
    """
    score, strength, feedback = _score_password(password)
    charset = _charset_size(password)
    n = len(password) or 1
    keyspace = float(charset**n)

    # Average case: half the keyspace before finding the password
    crack_seconds = (keyspace / 2) / GUESSES_PER_SECOND

    return {
        "strength": strength,
        "score": score,
        "charset_size": charset,
        "keyspace": keyspace,
        "crack_time_seconds": crack_seconds,
        "crack_time_human": _format_duration(crack_seconds),
        "feedback": feedback,
    }
