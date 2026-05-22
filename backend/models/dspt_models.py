from pydantic import BaseModel


class DsptItem(BaseModel):
    id: int
    title: str
    description: str
    evidence_required: str
    category: str


class DsptAssertionsResponse(BaseModel):
    assertions: list[DsptItem]
