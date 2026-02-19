from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.api.auth import get_current_user
from app.models.user import User
from app.models.diagnostic import Diagnostic
from app.services.mcq_engine import get_diagnostic_questions, evaluate_diagnostic

router = APIRouter(prefix="/diagnostic", tags=["diagnostic"])

@router.get("/start")
async def start_test(current_user: User = Depends(get_current_user)):
    if not current_user.profile:
        raise HTTPException(status_code=400, detail="Profile incomplete")
    
    questions = get_diagnostic_questions(
        role=current_user.profile.job_role, 
        major=current_user.profile.major
    )
    return {"questions": questions}

@router.post("/submit")
async def submit_test(answers: list, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    results = evaluate_diagnostic(
        answers, 
        current_user.profile.job_role, 
        current_user.profile.major
    )
    
    diag_rec = db.query(Diagnostic).filter(Diagnostic.user_id == current_user.id).first()
    if not diag_rec:
        diag_rec = Diagnostic(user_id=current_user.id, **results)
        db.add(diag_rec)
    else:
        for key, value in results.items():
            setattr(diag_rec, key, value)
            
    db.commit()
    return {"status": "success"}