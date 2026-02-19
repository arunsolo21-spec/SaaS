from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from sqlalchemy.sql import func
import json
import redis

from app.db.session import get_db
from app.api.auth import get_current_user
from app.models.user import User
from app.models.interview import InterviewSession
from app.models.diagnostic import Diagnostic
from app.models.attempt import Attempt
from app.services.voice_engine import VoiceEngine
from app.services.ai_engine import AIEngine
from app.schemas.interview import InterviewStartRequest, InterviewResponse
from app.core.config import settings

router = APIRouter(prefix="/interview", tags=["interview"])

# Redis connection
r = redis.Redis(
    host=settings.REDIS_HOST,
    port=settings.REDIS_PORT,
    decode_responses=True
)

# ---------------------------
# START INTERVIEW
# ---------------------------
@router.post("/start", response_model=InterviewResponse)
async def start_interview(
    request: InterviewStartRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    truth_data = db.query(Diagnostic).filter(
        Diagnostic.user_id == current_user.id
    ).first()

    if not truth_data:
        raise HTTPException(status_code=400, detail="Complete diagnostic test first")

    if not current_user.profile:
        raise HTTPException(status_code=400, detail="Complete user profile first")

    role = request.role_override or current_user.profile.job_role

    session = InterviewSession(
        user_id=current_user.id,
        language_used=truth_data.recommended_language,
        difficulty_level=truth_data.recommended_difficulty,
        status="active"
    )

    db.add(session)
    db.commit()
    db.refresh(session)

    ai_engine = AIEngine()
    greeting_text = await ai_engine.generate_greeting(
        language=session.language_used,
        difficulty=session.difficulty_level,
        role=role
    )

    voice = VoiceEngine()
    voice_url = await voice.text_to_speech(
        greeting_text,
        session.language_used
    )

    # Initialize transcript in Redis
    memory_key = f"session:{session.id}:transcript"
    r.set(memory_key, json.dumps([
        {"speaker": "ai", "text": greeting_text}
    ]))

    return InterviewResponse(
        session_id=session.id,
        initial_greeting=greeting_text,
        voice_url=voice_url
    )


# ---------------------------
# LIVE VOICE INTERACTION
# ---------------------------
@router.post("/{session_id}/respond")
async def respond(
    session_id: int,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    session = db.query(InterviewSession).filter(
        InterviewSession.id == session_id,
        InterviewSession.user_id == current_user.id,
        InterviewSession.status == "active"
    ).first()

    if not session:
        raise HTTPException(status_code=400, detail="Session not active")

    voice = VoiceEngine()
    audio = await file.read()

    user_text = await voice.speech_to_text(
        audio,
        content_type=file.content_type or "audio/webm"
    )

    if not user_text:
        return {"error": "Could not understand audio"}

    memory_key = f"session:{session_id}:transcript"
    transcript = json.loads(r.get(memory_key) or "[]")

    user_turns = [t for t in transcript if t["speaker"] == "user"]
    if len(user_turns) >= 2:
        raise HTTPException(status_code=400, detail="Interview already completed")

    transcript.append({"speaker": "user", "text": user_text})

    ai_engine = AIEngine()

    # First answer → follow-up
    if len(user_turns) == 0:
        ai_text = await ai_engine.generate_follow_up(
            transcript,
            session.language_used,
            session.difficulty_level
        )

        transcript.append({"speaker": "ai", "text": ai_text})
        r.set(memory_key, json.dumps(transcript))

        voice_url = await voice.text_to_speech(
            ai_text,
            session.language_used
        )

        return {
            "ai_text": ai_text,
            "voice_url": voice_url,
            "is_final": False
        }

    # Second answer → end interview
    session.status = "completed"
    session.ended_at = func.now()
    db.commit()

    r.set(memory_key, json.dumps(transcript))

    final_text = "Thank you. That concludes our practice session."
    voice_url = await voice.text_to_speech(
        final_text,
        session.language_used
    )

    return {
        "ai_text": final_text,
        "voice_url": voice_url,
        "is_final": True
    }


# ---------------------------
# END INTERVIEW + SAVE ATTEMPT
# ---------------------------
@router.post("/{session_id}/end")
async def end_interview(
    session_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    session = db.query(InterviewSession).filter(
        InterviewSession.id == session_id,
        InterviewSession.user_id == current_user.id,
        InterviewSession.status == "completed"
    ).first()

    if not session:
        raise HTTPException(status_code=400, detail="Interview not completed")

    memory_key = f"session:{session_id}:transcript"
    raw = r.get(memory_key)
    if not raw:
        raise HTTPException(status_code=400, detail="Transcript not found")

    transcript = json.loads(raw)

    ai_engine = AIEngine()
    evaluation = await ai_engine.generate_evaluation(transcript)

    attempt = Attempt(
        user_id=current_user.id,
        interview_session_id=session.id,
        transcript=transcript,
        score_clarity=evaluation["score_clarity"],
        score_confidence=evaluation["score_confidence"],
        score_structure=evaluation["score_structure"],
        total_score=evaluation["total_score"],
        feedback_well=evaluation["feedback_well"],
        feedback_improvement=evaluation["feedback_improvement"],
        feedback_action=evaluation["feedback_action"]
    )

    db.add(attempt)
    db.commit()
    db.refresh(attempt)

    # Cleanup Redis
    r.delete(memory_key)

    return {
        "attempt_id": attempt.id,
        "total_score": attempt.total_score,
        "feedback": {
            "well": attempt.feedback_well,
            "improvement": attempt.feedback_improvement,
            "action": attempt.feedback_action
        }
    }
