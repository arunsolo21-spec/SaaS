from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.base import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now()
    )

    profile = relationship(
        "UserProfile",
        back_populates="user",
        uselist=False,
        cascade="all, delete-orphan"
    )

    attempts = relationship(
        "Attempt",
        back_populates="user",
        cascade="all, delete-orphan"
    )

    resume = relationship(
    "Resume",
    back_populates="user",
    uselist=False,
    cascade="all, delete-orphan"
    )


    def __repr__(self):
        return f"<User id={self.id} email={self.email}>"
