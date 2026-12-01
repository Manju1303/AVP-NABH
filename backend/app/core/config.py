from functools import lru_cache
from typing import List
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    APP_NAME: str = "AVP DigiCare Consulting Services"
    ENVIRONMENT: str = "development"
    DEBUG: bool = False

    DATABASE_URL: str = "sqlite:///./avp_digicare_public.db"

    FRONTEND_URL: str = "https://manju1303.github.io/AVP-NABH"
    ALLOWED_ORIGINS: str = "http://localhost:3000,https://manju1303.github.io"

    RESEND_API_KEY: str = ""
    EMAIL_FROM: str = "AVP DigiCare <noreply@avpdigicare.example>"

    # Configurable public contact details (leave phone/whatsapp empty until verified)
    BUSINESS_EMAIL: str = "avpdigicare@gmail.com"
    BUSINESS_PHONE: str = ""
    WHATSAPP_NUMBER: str = ""
    OFFICE_ADDRESS: str = "Kavindapadi, Bhavani Taluk, Erode District, Tamil Nadu, India"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    @property
    def cors_origins(self) -> List[str]:
        return [o.strip() for o in self.ALLOWED_ORIGINS.split(",") if o.strip()]


@lru_cache()
def get_settings() -> Settings:
    return Settings()
