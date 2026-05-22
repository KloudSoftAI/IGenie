from fastapi import APIRouter, Depends
from pydantic import BaseModel

from core.auth import get_current_user
from services.dsa_service import get_dsa_preview

router = APIRouter(prefix="/dsa", tags=["dsa"])


class DsaPreviewResponse(BaseModel):
    content: str
    read_only: bool = True


@router.get("/preview", response_model=DsaPreviewResponse)
async def read_dsa_preview(user: dict = Depends(get_current_user)):
    _ = user
    return DsaPreviewResponse(content=get_dsa_preview())
