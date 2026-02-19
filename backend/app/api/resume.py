from fastapi import APIRouter, Depends, UploadFile, File, BackgroundTasks
from sqlalchemy.orm import Session
from pathlib import Path
import uuid
import logging

from app.db.session import get_db, SessionLocal
from app.api.auth import get_current_user
from app.models.user import User
from app.models.resume import Resume
from app.services.resume_parser import parse_resume_document

router = APIRouter(prefix="/resume", tags=["resume"])

UPLOAD_DIR = Path("uploads/resumes")
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

logger = logging.getLogger(__name__)

@router.post("/upload")
async def upload_resume(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    
    file_ext = Path(file.filename).suffix
    filename = f"{uuid.uuid4()}{file_ext}"
    file_path = UPLOAD_DIR / filename

    content = await file.read()
    with open(file_path, "wb") as f:
        f.write(content)

    
    resume_rec = db.query(Resume).filter(
        Resume.user_id == current_user.id
    ).first()

    if not resume_rec:
        resume_rec = Resume(
            user_id=current_user.id,
            file_path=str(file_path)
        )
        db.add(resume_rec)
    else:
        resume_rec.file_path = str(file_path)

    db.commit()

    
    background_tasks.add_task(
        process_and_save_resume,
        content,
        current_user.id
    )

    return {
        "message": "Resume uploaded successfully. Background processing started."
    }
def process_and_save_resume(content: bytes, user_id: int):
    db = SessionLocal()
    try:
        context = parse_resume_document(content)

        resume_rec = db.query(Resume).filter(
            Resume.user_id == user_id
        ).first()

        if resume_rec:
            resume_rec.parsed_context = context
            db.commit()

    except Exception as e:
        logger.warning(f"Resume parsing failed for user {user_id}: {e}")

    finally:
        db.close()
