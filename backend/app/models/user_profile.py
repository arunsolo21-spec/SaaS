from sqlalchemy import Column, Integer, String, ForeignKey, Text, Enum
from sqlalchemy.orm import relationship
from app.db.base import Base
import enum

class ConfidenceLevel(str, enum.Enum):
    LOW = "Low"
    MEDIUM = "Medium"
    HIGH = "High"

class UserProfile(Base):
    __tablename__ = "user_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        unique=True,
        nullable=False
    )

    job_role = Column(String, nullable=False)
    major = Column(String, nullable=False)

    self_confidence = Column(
        Enum(ConfidenceLevel, name="confidence_level_enum"),
        nullable=False,
        server_default=ConfidenceLevel.MEDIUM.value
    )

    background_notes = Column(Text, nullable=True)

    user = relationship("User", back_populates="profile")

    def __repr__(self):
        return f"<UserProfile user_id={self.user_id} role={self.job_role}>"
