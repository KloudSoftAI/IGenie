from datetime import UTC, datetime, timedelta

import bcrypt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from jose import JWTError, jwt

from core.config import settings

# DEMO ONLY — single demo user, not for production
DEMO_USERNAME = "demo"
# bcrypt hash of "demo" — generated once, not at import time
DEMO_PASSWORD_HASH = b"$2b$12$O4/AF6744qHxBCNRpXXksOjV3lLqfrYnB3p.eVy5jLXZjQ8hEfkY6"

security = HTTPBearer(auto_error=False)


def verify_demo_credentials(username: str, password: str) -> bool:
    if username != DEMO_USERNAME:
        return False
    return bcrypt.checkpw(password.encode(), DEMO_PASSWORD_HASH)


def create_access_token(data: dict) -> str:
    to_encode = data.copy()
    expire = datetime.now(UTC) + timedelta(minutes=settings.access_token_expire_minutes)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, settings.jwt_secret, algorithm=settings.jwt_algorithm)


def verify_token(token: str) -> dict | None:
    try:
        return jwt.decode(
            token, settings.jwt_secret, algorithms=[settings.jwt_algorithm]
        )
    except JWTError:
        return None


async def get_current_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(security),
) -> dict:
    if credentials is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated",
        )
    payload = verify_token(credentials.credentials)
    if payload is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
        )
    return payload
