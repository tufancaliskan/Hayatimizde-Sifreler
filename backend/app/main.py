"""
Hayatımızda Şifreler — FastAPI application entry point.

Run with: uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
(from the backend/ directory)
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import CORS_ORIGINS
from app.routers import games, password

app = FastAPI(
    title="Hayatımızda Şifreler API",
    description="Stateless cryptographic tools for the university IS course project.",
    version="1.0.0",
)

# Allow React dev server (and production origin when configured) to call the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(password.router)
app.include_router(games.router)


@app.get("/api/health")
def health_check() -> dict[str, str]:
    """Simple liveness probe for frontend and deployment checks."""
    return {"status": "ok", "message": "API çalışıyor"}
