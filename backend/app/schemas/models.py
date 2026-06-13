"""API contract models shared across routers."""

from typing import Literal

from pydantic import BaseModel, Field


class PasswordStrengthRequest(BaseModel):
    """User-submitted password for strength and crack-time analysis."""

    password: str = Field(..., min_length=0, max_length=512)


class PasswordStrengthResponse(BaseModel):
    """Strength score, human-readable feedback, and brute-force duration."""

    strength: Literal["very_weak", "weak", "fair", "strong", "very_strong"]
    score: int = Field(..., ge=0, le=100, description="Numeric strength 0–100")
    charset_size: int = Field(..., description="Estimated alphabet size used in keyspace")
    keyspace: float = Field(..., description="Approximate number of possible passwords")
    crack_time_seconds: float = Field(..., description="Seconds at 10B guesses/sec (average case)")
    crack_time_human: str = Field(..., description="Formatted duration e.g. '45 years'")
    feedback: list[str] = Field(default_factory=list)


class CaesarRequest(BaseModel):
    """Caesar cipher encrypt/decrypt request."""

    text: str = Field(..., min_length=0, max_length=5000)
    shift: int = Field(default=3, ge=0, le=25)
    mode: Literal["encrypt", "decrypt"]


class CaesarResponse(BaseModel):
    result: str
    shift: int
    mode: str
    note: str


class PhishingAnswerItem(BaseModel):
    question_id: int
    guess_phishing: bool


class PhishingCheckRequest(BaseModel):
    answers: list[PhishingAnswerItem] = Field(..., min_length=1)


class PhishingQuestionPublic(BaseModel):
    id: int
    channel: str
    from_label: str
    body: str


class PhishingResultItem(BaseModel):
    question_id: int
    correct: bool
    is_phishing: bool
    explanation: str


class PhishingCheckResponse(BaseModel):
    correct: int
    total: int
    score_percent: int
    results: list[PhishingResultItem]
