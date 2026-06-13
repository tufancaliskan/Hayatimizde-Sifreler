"""Password strength and brute-force calculator endpoints."""

from fastapi import APIRouter

from app.schemas.models import PasswordStrengthRequest, PasswordStrengthResponse
from app.services.password_strength import analyze_password

router = APIRouter(prefix="/api", tags=["password"])


@router.post("/password-strength", response_model=PasswordStrengthResponse)
def password_strength(body: PasswordStrengthRequest) -> PasswordStrengthResponse:
    """
    Analyze password strength and estimate crack time at 10B guesses/second.
    """
    data = analyze_password(body.password)
    return PasswordStrengthResponse(**data)
