from pydantic import BaseModel, EmailStr
from typing import Optional

# --- User Auth Schemas ---
class UserCreate(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: int
    email: EmailStr

    class Config:
        from_attributes = True

# --- User Profile Schemas (Fixes your current error) ---
class ProfileCreate(BaseModel):
    job_role: str
    major: str
    intent: Optional[str] = None

class ProfileResponse(BaseModel):
    id: int
    user_id: int
    job_role: str
    major: str
    intent: Optional[str] = None

    class Config:
        from_attributes = True