from pydantic import BaseModel
from typing import List, Dict
from datetime import datetime

class AttemptResponse(BaseModel):
    id: int
    interview_session_id: int

    transcript: List[Dict[str, str]]  # [{"speaker": "...", "text": "..."}]

    total_score: int
    score_clarity: int
    score_confidence: int
    score_structure: int

    feedback_well: str
    feedback_improvement: str
    feedback_action: str

    created_at: datetime

    class Config:
        from_attributes = True
