from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "Interview AI SaaS"
    DATABASE_URL: str
    REDIS_HOST: str = "localhost"
    REDIS_PORT: int = 6379

    # Add this line if it is missing or misspelled
    JWT_SECRET_KEY: str 

    OPENAI_API_KEY: str
    DEEPGRAM_API_KEY: str
    SARVAM_API_KEY: str
    ELEVENLABS_API_KEY: str
    ELEVENLABS_VOICE_ID: str

    class Config:
        env_file = ".env"
        # Optional: Set extra to 'ignore' to prevent this error in the future
        extra = "ignore" 

settings = Settings()