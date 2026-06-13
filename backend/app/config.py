"""Application configuration and constants."""

import os

# Brute-force assumption: 10 billion guesses per second (modern GPU cluster estimate)
GUESSES_PER_SECOND: int = 10_000_000_000

# CORS — Render'da CORS_ORIGINS=https://proje-adin.vercel.app
_default_origins = "http://localhost:5173,http://127.0.0.1:5173"
CORS_ORIGINS: list[str] = [
    origin.strip()
    for origin in os.getenv("CORS_ORIGINS", _default_origins).split(",")
    if origin.strip()
]
