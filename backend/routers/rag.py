from fastapi import APIRouter, BackgroundTasks

from services.rag_sources import (
    RAG_SOURCES,
    cache_is_stale,
    load_cache,
    refresh_cache,
)

router = APIRouter(prefix="/rag", tags=["rag"])


@router.get("/status")
async def rag_status():
    cache = load_cache()
    return {
        "sources_count": len(RAG_SOURCES),
        "cache_exists": bool(cache),
        "cache_stale": cache_is_stale(),
        "refreshed_at": cache.get("refreshed_at"),
        "sources": [
            {
                "id": s["id"],
                "title": s["title"],
                "authority": s["authority"],
                "url": s["url"],
            }
            for s in RAG_SOURCES
        ],
    }


@router.post("/refresh")
async def trigger_refresh(background_tasks: BackgroundTasks):
    background_tasks.add_task(refresh_cache)
    return {
        "message": (
            "Cache refresh started in background. "
            "Check /api/rag/status in 60 seconds."
        )
    }
