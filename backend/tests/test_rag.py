import os

os.environ.setdefault("IGENIE_JWT_SECRET", "test-secret-key-for-jwt-signing-32c")

from fastapi.testclient import TestClient

from main import app
from services import ig_chat
from services.rag_sources import RAG_SOURCES

client = TestClient(app)


def test_rag_status_returns_20_sources():
    r = client.get("/api/rag/status")
    assert r.status_code == 200
    data = r.json()
    assert data["sources_count"] == 20
    assert len(data["sources"]) == 20
    assert data["sources"][0]["id"] in {s["id"] for s in RAG_SOURCES}


def test_rag_refresh_endpoint():
    r = client.post("/api/rag/refresh")
    assert r.status_code == 200
    assert "refresh" in r.json()["message"].lower()


def test_detect_topics_dpia():
    topics = ig_chat.detect_topics("When is a DPIA required for NHS projects?")
    assert "dpia" in topics


def test_detect_topics_defaults_general():
    topics = ig_chat.detect_topics("Hello there")
    assert topics == ["general"]
