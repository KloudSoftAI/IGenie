from fastapi import APIRouter, Depends, HTTPException, Request
from pydantic import BaseModel

from core.auth import create_access_token, get_current_user, verify_demo_credentials
from core.rate_limit import AI_LIMIT, limiter
from models.chat_models import ChatRequest, ChatResponse
from services import ig_chat

router = APIRouter()


class LoginRequest(BaseModel):
    username: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


@router.post("/auth/login", response_model=TokenResponse)
@limiter.limit("10/minute")
async def login(request: Request, body: LoginRequest):
    if not verify_demo_credentials(body.username, body.password):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = create_access_token({"sub": body.username})
    return TokenResponse(access_token=token)


@router.post("/chat", response_model=ChatResponse)
@limiter.limit(AI_LIMIT)
async def post_chat(
    request: Request,
    body: ChatRequest,
    user: dict = Depends(get_current_user),
):
    _ = user
    reply, truncated = await ig_chat.chat(body.message, body.history)
    return ChatResponse(reply=reply, history_truncated=truncated)
