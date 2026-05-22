import os

import pytest
from fastapi.testclient import TestClient

os.environ.setdefault("IGENIE_JWT_SECRET", "test-secret-key-for-jwt-signing-32c")

from main import app  # noqa: E402

client = TestClient(app)


@pytest.fixture
def token():
    r = client.post("/api/auth/login", json={"username": "demo", "password": "demo"})
    return r.json()["access_token"]


def test_step_1_content(token):
    r = client.get("/api/dpia/step/1", headers={"Authorization": f"Bearer {token}"})
    assert r.status_code == 200
    data = r.json()
    assert data["locked"] is False
    assert data["content"] is not None
    assert "Data Controller" in data["content"]


def test_step_3_content(token):
    r = client.get("/api/dpia/step/3", headers={"Authorization": f"Bearer {token}"})
    assert r.status_code == 200
    data = r.json()
    assert data["locked"] is False
    assert data["content"] is not None


def test_step_4_unlocked(token):
    r = client.get("/api/dpia/step/4", headers={"Authorization": f"Bearer {token}"})
    assert r.status_code == 200
    data = r.json()
    assert data["locked"] is False
    assert data["content"] is not None
    assert "Risk Assessment" in data["content"]


def test_step_5_unlocked(token):
    r = client.get("/api/dpia/step/5", headers={"Authorization": f"Bearer {token}"})
    assert r.status_code == 200
    data = r.json()
    assert data["locked"] is False
    assert data["content"] is not None
    assert "Sign-off" in data["content"]


def test_dsa_preview(token):
    r = client.get("/api/dsa/preview", headers={"Authorization": f"Bearer {token}"})
    assert r.status_code == 200
    data = r.json()
    assert data["read_only"] is True
    assert "Data Sharing Agreement" in data["content"]


def test_dspt_items(token):
    r = client.get("/api/dspt/items", headers={"Authorization": f"Bearer {token}"})
    assert r.status_code == 200
    items = r.json()
    assert len(items) == 10
    assert items[0]["title"] == "Personal Confidentiality"
    assert "evidence_required" in items[0]
    assert "category" in items[0]

    r2 = client.get("/api/dspt/assertions", headers={"Authorization": f"Bearer {token}"})
    assert r2.status_code == 200
    assert len(r2.json()["assertions"]) == 10
