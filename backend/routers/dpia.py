from fastapi import APIRouter, Depends

from core.auth import get_current_user
from models.dpia_models import DpiaStepResponse
from services.dpia_service import get_all_steps, get_step

router = APIRouter(prefix="/dpia", tags=["dpia"])


@router.get("/steps", response_model=list[DpiaStepResponse])
async def list_steps(user: dict = Depends(get_current_user)):
    _ = user
    return get_all_steps()


@router.get("/step/{step}", response_model=DpiaStepResponse)
async def read_step(step: int, user: dict = Depends(get_current_user)):
    _ = user
    return get_step(step)
