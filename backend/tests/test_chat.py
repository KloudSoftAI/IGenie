import os
from unittest.mock import AsyncMock, MagicMock, patch

import pytest

os.environ.setdefault("IGENIE_JWT_SECRET", "test-secret-key-for-jwt-signing-32c")

from fastapi.testclient import TestClient

from main import app  # noqa: E402
from models.chat_models import Message
from services import ig_chat

client = TestClient(app)


def test_truncate_history():
    history = [Message(role="user", content=f"msg{i}") for i in range(25)]
    truncated, was_truncated = ig_chat.truncate_history(history)
    assert was_truncated is True
    assert len(truncated) == 20
    assert truncated[0].content == "msg5"


def test_truncate_history_under_limit():
    history = [Message(role="user", content="hello")]
    truncated, was_truncated = ig_chat.truncate_history(history)
    assert was_truncated is False
    assert len(truncated) == 1


@pytest.mark.asyncio
async def test_chat_empty_history():
    mock_response = MagicMock()
    mock_response.raise_for_status = MagicMock()
    mock_response.json.return_value = {
        "message": {"role": "assistant", "content": "Hello from IGenie"}
    }

    mock_client = MagicMock()
    mock_client.post = AsyncMock(return_value=mock_response)
    mock_client.__aenter__ = AsyncMock(return_value=mock_client)
    mock_client.__aexit__ = AsyncMock(return_value=None)

    with patch("services.ig_chat.httpx.AsyncClient", return_value=mock_client):
        reply, truncated = await ig_chat.chat("Hi", [])
    assert reply == "Hello from IGenie"
    assert truncated is False


@pytest.mark.asyncio
async def test_chat_api_mocked():
    mock_response = MagicMock()
    mock_response.raise_for_status = MagicMock()
    mock_response.json.return_value = {
        "message": {"role": "assistant", "content": "Test reply"}
    }

    mock_client = MagicMock()
    mock_client.post = AsyncMock(return_value=mock_response)
    mock_client.__aenter__ = AsyncMock(return_value=mock_client)
    mock_client.__aexit__ = AsyncMock(return_value=None)

    login = client.post(
        "/api/auth/login", json={"username": "demo", "password": "demo"}
    )
    token = login.json()["access_token"]

    with patch("services.ig_chat.httpx.AsyncClient", return_value=mock_client):
        r = client.post(
            "/api/chat",
            json={"message": "What is GDPR?", "history": []},
            headers={"Authorization": f"Bearer {token}"},
        )
    assert r.status_code == 200
    assert r.json()["reply"] == "Test reply"
