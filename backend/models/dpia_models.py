from pydantic import BaseModel


class DpiaStepResponse(BaseModel):
    step: int
    title: str
    content: str | None
    locked: bool
    lock_reason: str | None
