import asyncio
import logging

from apscheduler.schedulers.asyncio import AsyncIOScheduler
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded

from core.config import settings
from core.rate_limit import limiter
from routers import chat, dpia, dsa, dspt, rag
from services import ig_chat
from services.rag_sources import cache_is_stale, refresh_cache

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

scheduler = AsyncIOScheduler()

app = FastAPI(title="IGenie Free", version="0.1.0")
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat.router, prefix="/api")
app.include_router(dpia.router, prefix="/api")
app.include_router(dsa.router, prefix="/api")
app.include_router(dspt.router, prefix="/api")
app.include_router(rag.router, prefix="/api")


@app.get("/api/health")
async def health():
    result = {
        "status": "ok",
        "product": "igenie-free",
        "version": "0.1.0",
        "llm": "ollama",
        "model": settings.ollama_model,
    }
    try:
        ollama_status = await ig_chat.check_ollama_health()
        result["ollama"] = ollama_status
        if not ollama_status.get("model_available"):
            result["status"] = "degraded"
            result["warning"] = (
                f"Model {settings.ollama_model} not pulled — "
                f"run: ollama pull {settings.ollama_model}"
            )
    except Exception as exc:
        result["status"] = "degraded"
        result["ollama"] = {"ollama_reachable": False, "error": str(exc)}
    return result


@app.on_event("startup")
async def startup():
    logger.info(
        "IGenie Free running on port %s — Ollama model: %s @ %s",
        settings.port,
        settings.ollama_model,
        settings.ollama_base_url,
    )
    if cache_is_stale():
        asyncio.create_task(refresh_cache())
    scheduler.add_job(refresh_cache, "cron", day=1, hour=2)
    scheduler.start()


@app.on_event("shutdown")
async def shutdown():
    scheduler.shutdown(wait=False)
