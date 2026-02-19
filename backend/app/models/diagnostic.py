from sqlalchemy import Column, Integer, ForeignKey, String, JSON, Float, DateTime
from sqlalchemy.sql import func
from app.db.base import Base

class Diagnostic(Base):
    __tablename__ = "diagnostics"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True, nullable=False)
    knowledge_level = Column(String, nullable=False)
    score_percentage = Column(Float, nullable=False)
    recommended_difficulty = Column(String, nullable=False)
    recommended_language = Column(String, nullable=False)
    strengths = Column(JSON, nullable=True)
    weak_areas = Column(JSON, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())