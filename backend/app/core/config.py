from functools import lru_cache
from typing import List
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    APP_NAME: str = "AVP DigiCare Consulting Services"
    ENVIRONMENT: str = "development"
    DEBUG: bool = True

    DATABASE_URL: str = "sqlite:///./avp_digicare_dev.db"

    JWT_SECRET_KEY: str = "dev-insecure-secret-change-in-production-at-least-32-chars"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 120
    FIELD_ENCRYPTION_KEY: str = ""

    FRONTEND_URL: str = "http://localhost:3000"
    ALLOWED_ORIGINS: str = "http://localhost:3000"

    STORAGE_PROVIDER: str = "local"
    LOCAL_UPLOAD_DIR: str = "./private_uploads"
    SUPABASE_URL: str = ""
    SUPABASE_SERVICE_KEY: str = ""
    SUPABASE_MEDICAL_BUCKET: str = "medical-documents"

    RESEND_API_KEY: str = ""
    EMAIL_FROM: str = "AVP DigiCare <noreply@avpdigicare.example>"

    RAZORPAY_ENABLED: bool = False
    RAZORPAY_KEY_ID: str = ""
    RAZORPAY_KEY_SECRET: str = ""

    SEED_DEMO_DATA: bool = True
    ADMIN_SEED_EMAIL: str = "admin@avpdigicare.com"
    ADMIN_SEED_PASSWORD: str = "Admin@AVP2026!"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    @property
    def cors_origins(self) -> List[str]:
        return [o.strip() for o in self.ALLOWED_ORIGINS.split(",") if o.strip()]


@lru_cache()
def get_settings() -> Settings:
    return Settings()
