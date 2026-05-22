import os

from fastapi.testclient import TestClient

# Test env before app import
os.environ.setdefault("IGENIE_JWT_SECRET", "test-secret-key-for-jwt-signing-32c")
os.environ.setdefault("IGENIE_ANTHROPIC_API_KEY", "test-key")

from main import app  # noqa: E402

client = TestClient(app)


def auth_header(token: str) -> dict:
    return {"Authorization": f"Bearer {token}"}


def test_login_demo_success():
    r = client.post("/api/auth/login", json={"username": "demo", "password": "demo"})
    assert r.status_code == 200
    data = r.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"


def test_login_wrong_password():
    r = client.post("/api/auth/login", json={"username": "demo", "password": "wrong"})
    assert r.status_code == 401


def test_protected_route_no_token():
    r = client.get("/api/dpia/step/1")
    assert r.status_code == 401


def test_protected_route_valid_token():
    login = client.post(
        "/api/auth/login", json={"username": "demo", "password": "demo"}
    )
    token = login.json()["access_token"]
    r = client.get("/api/dpia/step/1", headers=auth_header(token))
    assert r.status_code == 200
