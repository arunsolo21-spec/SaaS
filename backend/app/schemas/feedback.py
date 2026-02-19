from pydantic import BaseModel
from typing import List, Dict
from datetime import datetime

class FeedbackResponse(BaseModel):
    total_score: int
    score_clarity: int
    score_confidence: int
    score_structure: int
    feedback_well: str
    feedback_improvement: str
    feedback_action: str
    transcript: List[Dict[str, str]]
    created_at: datetime

    class Config:
        from_attributes = True