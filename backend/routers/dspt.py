from fastapi import APIRouter, Depends

from core.auth import get_current_user
from models.dspt_models import DsptAssertionsResponse, DsptItem
from services.dspt_service import get_dspt_items

router = APIRouter(prefix="/dspt", tags=["dspt"])


@router.get("/items", response_model=list[DsptItem])
async def list_dspt_items(user: dict = Depends(get_current_user)):
    _ = user
    return get_dspt_items()


@router.get("/assertions", response_model=DsptAssertionsResponse)
async def get_assertions(user: dict = Depends(get_current_user)):
    _ = user
    return DsptAssertionsResponse(assertions=get_dspt_items())
