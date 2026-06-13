"""Interactive game endpoints: Caesar cipher, hash demo, phishing quiz."""

from fastapi import APIRouter

from app.schemas.models import (
    CaesarRequest,
    CaesarResponse,
    PhishingCheckRequest,
    PhishingCheckResponse,
    PhishingQuestionPublic,
    PhishingResultItem,
)
from app.services.caesar_cipher import decrypt, encrypt
from app.services.phishing_game import get_questions_for_client, score_answers

router = APIRouter(prefix="/api", tags=["games"])

CAESAR_NOTE = (
    "Sezar şifresi tarihsel bir örnektir; günümüzde güvenli sayılmaz. "
    "Modern kriptografi çok daha güçlü algoritmalar kullanır."
)


@router.post("/caesar", response_model=CaesarResponse)
def caesar_cipher(body: CaesarRequest) -> CaesarResponse:
    """Encrypt or decrypt text with Caesar (shift) cipher."""
    if body.mode == "encrypt":
        result = encrypt(body.text, body.shift)
    else:
        result = decrypt(body.text, body.shift)
    return CaesarResponse(
        result=result,
        shift=body.shift,
        mode=body.mode,
        note=CAESAR_NOTE,
    )


@router.get("/phishing-game", response_model=list[PhishingQuestionPublic])
def phishing_questions() -> list[PhishingQuestionPublic]:
    """Return phishing quiz scenarios (answers not included)."""
    return get_questions_for_client()


@router.post("/phishing-game/check", response_model=PhishingCheckResponse)
def phishing_check(body: PhishingCheckRequest) -> PhishingCheckResponse:
    """Grade phishing quiz answers."""
    raw = score_answers(
        [{"question_id": a.question_id, "guess_phishing": a.guess_phishing} for a in body.answers]
    )
    return PhishingCheckResponse(
        correct=raw["correct"],
        total=raw["total"],
        score_percent=raw["score_percent"],
        results=[PhishingResultItem(**r) for r in raw["results"]],
    )
