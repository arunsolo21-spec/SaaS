from pydantic import BaseModel
from typing import Optional

class InterviewStartRequest(BaseModel):
    role_override: Optional[str] = None

class InterviewResponse(BaseModel):
    session_id: int
    initial_greeting: str
    voice_url: Optional[str] = None
