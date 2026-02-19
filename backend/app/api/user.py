from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.user_profile import UserProfile
from app.schemas.user import ProfileCreate, ProfileResponse
from app.api.auth import get_current_user
from app.models.user import User

router = APIRouter(prefix="/user", tags=["user"])

@router.post("/profile", response_model=ProfileResponse)
async def create_or_update_profile(
    profile_data: ProfileCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    existing_profile = db.query(UserProfile).filter(UserProfile.user_id == current_user.id).first()

    if existing_profile:
        existing_profile.job_role = profile_data.job_role
        existing_profile.major = profile_data.major
        existing_profile.self_confidence = profile_data.self_confidence
        existing_profile.background_notes = profile_data.background_notes
        db_profile = existing_profile
    else:
        db_profile = UserProfile(
            user_id=current_user.id,
            **profile_data.model_dump()
        )
        db.add(db_profile)

    db.commit()
    db.refresh(db_profile)
    return db_profile