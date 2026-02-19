from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Import database infrastructure
from app.db.base import Base
from app.db.session import engine

# Import all your API routers
from app.api import auth, user, resume, diagnostic, interview

# 1. Create Database Tables
# This command looks at all models imported in app.db.base and 
# creates the tables in your database (or test.db file) automatically.
Base.metadata.create_all(bind=engine)

# 2. Initialize FastAPI
app = FastAPI(
    title="Interview AI SaaS API",
    description="Backend for AI-driven voice interviews.",
    version="1.0.0"
)

# 3. Configure CORS (Cross-Origin Resource Sharing)
# This allows your Next.js frontend (port 3000) to talk to this API (port 8000).
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For production, use ["http://localhost:3000"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 4. Register Routers
app.include_router(auth.router)
app.include_router(user.router)
app.include_router(resume.router)
app.include_router(diagnostic.router)
app.include_router(interview.router)

@app.get("/")
def health_check():
    return {
        "status": "online",
        "message": "The Interview AI Engine is ready."
    }