import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    app_name: str = "RehabAI API"
    database_url: str = "sqlite:///./rehab.db"
    huggingfacehub_api_token: str = os.getenv("HUGGINGFACEHUB_API_TOKEN", "")

    class Config:
        env_file = ".env"

settings = Settings()
