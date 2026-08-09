import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings

app = FastAPI(title="Deplot Showcase API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins.split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/v1/health")
def health():
    db_url = settings.database_url or os.environ.get("DATABASE_URL", "")
    return {
        "status": "ok" if db_url else "degraded",
        "service": "deplot-showcase-api",
        "database_configured": bool(db_url),
        "redis_configured": bool(settings.redis_url or os.environ.get("REDIS_URL")),
        "typesense_configured": bool(settings.typesense_host or os.environ.get("TYPESENSE_HOST")),
    }


@app.get("/api/v1/status")
def status():
    settings.require_database()
    return {
        "app": "deplot-showcase",
        "message": "API connected to PostgreSQL",
    }
