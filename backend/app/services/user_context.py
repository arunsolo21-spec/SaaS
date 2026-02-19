from sqlalchemy.orm import Session
from app.models.user_profile import UserProfile
from app.models.resume import Resume
from app.models.diagnostic import Diagnostic

def get_complete_user_context(db: Session, user_id: int):
    profile = db.query(UserProfile).filter(UserProfile.user_id == user_id).first()
    resume = db.query(Resume).filter(Resume.user_id == user_id).first()
    diagnostic = db.query(Diagnostic).filter(Diagnostic.user_id == user_id).first()

    if not profile or not diagnostic:
        return None

    return {
        "role": profile.job_role,
        "major": profile.major,
        "skills": resume.parsed_context.get("skills", []) if resume else [],
        "education": resume.parsed_context.get("education", "") if resume else "",
        "knowledge_level": diagnostic.knowledge_level,
        "difficulty": diagnostic.recommended_difficulty,
        "language": diagnostic.recommended_language
    }