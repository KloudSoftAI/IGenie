"""IG chat service — local Ollama LLM with RAG grounding and freeware history limits."""

import httpx

from core.config import settings
from models.chat_models import Message
from services.rag_sources import get_relevant_context

MAX_HISTORY = 20


def detect_topics(message: str) -> list[str]:
    """Map user message keywords to RAG topic tags."""
    msg = message.lower()
    topics: list[str] = []
    if any(w in msg for w in ["dpia", "impact assessment", "data protection impact"]):
        topics.append("dpia")
    if any(w in msg for w in ["dsa", "data sharing", "sharing agreement"]):
        topics.append("dsa")
    if any(w in msg for w in ["dspt", "data security", "toolkit"]):
        topics.append("dspt")
    if any(w in msg for w in ["caldicott", "guardian", "confidentiality"]):
        topics.append("caldicott")
    if any(w in msg for w in ["lawful basis", "article 6", "article 9", "consent"]):
        topics.append("lawful_basis")
    if any(w in msg for w in ["special category", "health data", "sensitive"]):
        topics.append("special_category")
    if any(w in msg for w in ["breach", "incident", "notification"]):
        topics.append("breach")
    if not topics:
        topics = ["general"]
    return topics


def build_system_prompt(user_message: str) -> str:
    """Build RAG-augmented system prompt for Ollama."""
    context = get_relevant_context(detect_topics(user_message))
    context_block = (
        context
        if context
        else "No cached context available — answering from training knowledge."
    )
    return f"""You are an expert NHS information governance assistant.
Answer questions about UK GDPR, NHS IG Framework, Caldicott Principles, DPIAs, DSAs, and DSPT.
Be accurate, cite sources, and always note that your output requires review by a qualified DPO or IG professional.
Never provide legal advice. Always recommend formal sign-off.

RELEVANT NHS/ICO GUIDANCE CONTEXT:
{context_block}

If citing guidance, quote the source title and URL provided above."""


def truncate_history(history: list[Message]) -> tuple[list[Message], bool]:
    """
    Freeware limit: only the most recent MAX_HISTORY messages are sent to the model.
    Returns (truncated_history, was_truncated).
    """
    if len(history) <= MAX_HISTORY:
        return history, False
    return history[-MAX_HISTORY:], True


async def chat(message: str, history: list[Message]) -> tuple[str, bool]:
    truncated, was_truncated = truncate_history(history)
    system_prompt = build_system_prompt(message)

    ollama_messages = [{"role": "system", "content": system_prompt}]
    ollama_messages.extend({"role": m.role, "content": m.content} for m in truncated)
    ollama_messages.append({"role": "user", "content": message})

    payload = {
        "model": settings.ollama_model,
        "messages": ollama_messages,
        "stream": False,
        "options": {
            "num_predict": settings.ollama_max_tokens,
            "temperature": 0.3,
        },
    }

    async with httpx.AsyncClient(timeout=settings.ollama_timeout_seconds) as client:
        response = await client.post(
            f"{settings.ollama_base_url.rstrip('/')}/api/chat",
            json=payload,
        )
        response.raise_for_status()
        data = response.json()

    reply = data.get("message", {}).get("content", "").strip()
    if not reply:
        raise RuntimeError("Ollama returned an empty response")
    return reply, was_truncated


async def check_ollama_health() -> dict:
    """Verify Ollama is running and the configured model is available."""
    async with httpx.AsyncClient(timeout=10.0) as client:
        tags = await client.get(f"{settings.ollama_base_url.rstrip('/')}/api/tags")
        tags.raise_for_status()
        models = [m.get("name", "") for m in tags.json().get("models", [])]
        model_available = any(
            settings.ollama_model in name or name.startswith(settings.ollama_model)
            for name in models
        )
        return {
            "ollama_reachable": True,
            "model": settings.ollama_model,
            "model_available": model_available,
            "installed_models": models,
        }
