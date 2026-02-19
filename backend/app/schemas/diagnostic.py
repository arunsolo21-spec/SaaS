from pydantic import BaseModel
from typing import List

class DiagnosticResponse(BaseModel):
    knowledge_level: str
    recommended_difficulty: str
    recommended_language: str
    strengths: List[str]
    weak_areas: List[str]

    class Config:
        from_attributes = True