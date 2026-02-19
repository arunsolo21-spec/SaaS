from sqlalchemy.ext.declarative import as_declarative, declared_attr

@as_declarative()
class Base:
    id: any
    __name__: str
    
    # Generate __tablename__ automatically from class name
    @declared_attr
    def __tablename__(cls) -> str:
        return cls.__name__.lower()

# IMPORTANT: Import every model here so 'Base.metadata.create_all' sees them
from app.models.user import User
from app.models.user_profile import UserProfile
from app.models.resume import Resume
from app.models.diagnostic import Diagnostic
from app.models.interview import InterviewSession
from app.models.attempt import Attempt