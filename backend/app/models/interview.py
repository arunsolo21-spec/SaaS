from sqlalchemy import Column, Integer, ForeignKey, String, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.base import Base

class InterviewSession(Base):
    __tablename__ = "interview_sessions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False
    )

    status = Column(String, nullable=False, default="active")
    language_used = Column(String, nullable=False)
    difficulty_level = Column(String, nullable=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    ended_at = Column(DateTime(timezone=True), nullable=True)

    user = relationship(
        "User",
        back_populates="interviews"
    )

    attempts = relationship(
        "Attempt",
        back_populates="interview_session",
        cascade="all, delete-orphan"
    )
