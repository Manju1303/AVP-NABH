from pydantic import BaseModel, EmailStr, Field


class PublicSettingsResponse(BaseModel):
    business_name: str
    brand_name: str
    tagline: str
    primary_phone: str
    whatsapp_number: str
    contact_email: str
    office_address: str


class LeadCreate(BaseModel):
    full_name: str = Field(min_length=2, max_length=160)
    organisation_name: str = Field(default="", max_length=200)
    phone: str = Field(min_length=6, max_length=40)
    email: EmailStr
    city: str = Field(min_length=2, max_length=160)
    required_service: str = Field(min_length=2, max_length=180)
    message: str = Field(default="", max_length=3000)
    consent_accepted: bool
    source_page: str = Field(default="/", max_length=200)
