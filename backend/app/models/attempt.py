from sqlalchemy import Column, Integer, ForeignKey, String, Text, JSON, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.base import Base

class Attempt(Base):
    __tablename__ = "attempts"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False
    )

    interview_session_id = Column(
        Integer,
        ForeignKey("interview_sessions.id", ondelete="CASCADE"),
        nullable=False
    )

    # Conversation transcript
    transcript = Column(JSON, nullable=False)

    # Scoring (bounded by logic)
    score_clarity = Column(Integer, nullable=False)     # 0–4
    score_confidence = Column(Integer, nullable=False)  # 0–3
    score_structure = Column(Integer, nullable=False)   # 0–3

    total_score = Column(Integer, nullable=False)       # sum of above

    # Human feedback
    feedback_well = Column(Text, nullable=False)
    feedback_improvement = Column(Text, nullable=False)
    feedback_action = Column(Text, nullable=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship(
        "User",
        back_populates="attempts"
    )

    interview_session = relationship(
        "InterviewSession",
        back_populates="attempts"
    )
