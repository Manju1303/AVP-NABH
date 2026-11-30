from datetime import datetime
from typing import Dict, List, Literal, Optional
from pydantic import BaseModel, EmailStr, Field


# --- Auth ---
class RegisterRequest(BaseModel):
    email: EmailStr
    full_name: str = Field(min_length=2, max_length=160)
    phone: Optional[str] = Field(default="", max_length=40)
    password: str = Field(min_length=8, max_length=128)
    account_type: Literal["PATIENT", "DOCTOR"] = "PATIENT"


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=128)


class UserResponse(BaseModel):
    id: int
    email: EmailStr
    full_name: str
    phone: Optional[str] = None
    role: str
    is_active: bool


class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse


# --- Public Settings & Leads & Bookings ---
class PublicSettingsResponse(BaseModel):
    business_name: str
    brand_name: str
    tagline: str
    primary_phone: str
    secondary_phone: str
    whatsapp_number: str
    contact_email: str
    office_address: str
    telemedicine_enabled: bool
    payments_enabled: bool
    phone_verified: bool


class LeadCreate(BaseModel):
    contact_person: str = Field(min_length=2, max_length=160)
    hospital_name: str = Field(default="", max_length=200)
    phone: str = Field(min_length=6, max_length=40)
    email: EmailStr
    location: str = Field(min_length=2, max_length=160)
    required_service: str = Field(min_length=2, max_length=180)
    message: str = Field(default="", max_length=3000)
    consent_accepted: bool
    source_page: str = Field(default="/", max_length=200)


class BookingCreate(BaseModel):
    contact_person: str = Field(min_length=2, max_length=160)
    hospital_name: str = Field(default="", max_length=200)
    phone: str = Field(min_length=6, max_length=40)
    email: EmailStr
    location: str = Field(min_length=2, max_length=160)
    service_name: str = Field(min_length=2, max_length=180)
    preferred_date: str = Field(min_length=8, max_length=20)
    preferred_time: str = Field(min_length=3, max_length=40)
    notes: str = Field(default="", max_length=3000)
    consent_accepted: bool


class ItRequestCreate(BaseModel):
    contact_name: str = Field(min_length=2, max_length=160)
    organization_name: str = Field(default="", max_length=200)
    email: EmailStr
    phone: str = Field(min_length=6, max_length=40)
    solution_category: str = Field(min_length=2, max_length=160)
    hospital_beds: Optional[int] = Field(default=None, ge=0, le=20000)
    target_timeline: str = Field(default="1–3 Months", max_length=80)
    requirements: str = Field(min_length=5, max_length=4000)
    consent_accepted: bool


class StatusUpdate(BaseModel):
    status: Literal["NEW", "CONTACTED", "QUALIFIED", "CONFIRMED", "COMPLETED", "CANCELLED"]
    internal_notes: Optional[str] = None


# --- NABH Readiness Assessment ---
class HospitalCreate(BaseModel):
    name: str = Field(min_length=2, max_length=200)
    facility_type: str = Field(default="Multi-Speciality Hospital", max_length=100)
    bed_count: int = Field(ge=1, le=10000)
    city: str = Field(min_length=2, max_length=120)
    district: str = Field(default="", max_length=120)
    state: str = Field(default="Tamil Nadu", max_length=120)
    contact_person: str = Field(min_length=2, max_length=160)
    contact_email: EmailStr
    contact_phone: str = Field(min_length=6, max_length=40)


class AssessmentStartRequest(BaseModel):
    hospital: HospitalCreate
    template_id: int


class AssessmentAnswerItem(BaseModel):
    question_id: int
    compliance_status: Literal["COMPLIANT", "PARTIAL", "NON_COMPLIANT", "NA"]
    notes: str = Field(default="", max_length=1500)
    document_available: bool = False


class AssessmentSubmitRequest(BaseModel):
    answers: List[AssessmentAnswerItem]
    request_consultation: bool = False


# --- Medical / Second Opinion ---
class DoctorOnboardingRequest(BaseModel):
    full_name: str = Field(min_length=2, max_length=160)
    qualification: str = Field(min_length=2, max_length=200)
    specialty: str = Field(min_length=2, max_length=120)
    registration_number: str = Field(min_length=3, max_length=120)
    registration_council: str = Field(min_length=3, max_length=180)
    experience_years: Optional[int] = Field(default=None, ge=0, le=80)
    bio: str = Field(min_length=10, max_length=3000)
    languages: str = Field(default="English, Tamil", max_length=200)
    consultation_mode: str = Field(default="Written Second Opinion", max_length=80)
    credential_reference: str = Field(min_length=3, max_length=255)


class DoctorAvailabilityItem(BaseModel):
    day_of_week: str = Field(min_length=3, max_length=20)
    start_time: str = Field(min_length=4, max_length=20)
    end_time: str = Field(min_length=4, max_length=20)
    is_available: bool = True


class DoctorVerificationRequest(BaseModel):
    verification_status: Literal["APPROVED", "REJECTED", "PENDING"]
    is_featured: Optional[bool] = None


class PatientProfileUpdate(BaseModel):
    date_of_birth: Optional[str] = Field(default=None, max_length=20)
    gender: Optional[str] = Field(default=None, max_length=30)
    city: Optional[str] = Field(default=None, max_length=120)
    emergency_contact: Optional[str] = Field(default=None, max_length=120)


class ConsentCreateRequest(BaseModel):
    consent_type: str = Field(default="SECOND_OPINION_TELEMEDICINE_DPDP", max_length=80)
    consent_version: str = Field(default="1.0", max_length=30)
    accepted: bool


class ConsultationCreateRequest(BaseModel):
    doctor_id: Optional[int] = None
    specialty: str = Field(min_length=2, max_length=120)
    preferred_date: Optional[str] = Field(default=None, max_length=20)
    chief_complaint: str = Field(min_length=5, max_length=3000)
    clinical_questions: str = Field(default="", max_length=3000)
    consultation_type: Literal["WRITTEN_SECOND_OPINION", "VIDEO_SECOND_OPINION"] = "WRITTEN_SECOND_OPINION"
    consent_accepted: bool


class ConsultationAssignDoctor(BaseModel):
    doctor_id: int
    status: Optional[str] = "ASSIGNED"


class MedicalOpinionCreate(BaseModel):
    opinion_summary: str = Field(min_length=10, max_length=6000)
    recommendations: str = Field(default="", max_length=4000)


class ConsultationFeedbackCreate(BaseModel):
    feedback: str = Field(min_length=3, max_length=2000)


# --- Admin CMS & Settings ---
class SettingsUpdateRequest(BaseModel):
    settings: Dict[str, str]


class TestimonialCreate(BaseModel):
    author_name: str = Field(min_length=2, max_length=160)
    role: str = Field(min_length=2, max_length=160)
    organization: str = Field(min_length=2, max_length=200)
    quote: str = Field(min_length=10, max_length=2000)
    is_verified: bool = False


class BlogPostCreate(BaseModel):
    slug: str = Field(min_length=3, max_length=200)
    title: str = Field(min_length=5, max_length=255)
    category: str = Field(min_length=2, max_length=120)
    excerpt: str = Field(min_length=10, max_length=1000)
    content: str = Field(min_length=20)
    author_name: str = Field(min_length=2, max_length=160)
    seo_title: str = ""
    seo_description: str = ""
    is_published: bool = True


class ProjectCreate(BaseModel):
    slug: str = Field(min_length=3, max_length=160)
    title: str = Field(min_length=4, max_length=255)
    client_name: str = Field(min_length=2, max_length=200)
    location: str = Field(min_length=2, max_length=160)
    category: str = Field(min_length=2, max_length=120)
    summary: str = Field(min_length=10)
    is_provisional: bool = True
    is_published: bool = True


class ClientCreate(BaseModel):
    name: str = Field(min_length=2, max_length=200)
    city: str = Field(default="Tamil Nadu", max_length=120)
    category: str = Field(default="Hospital", max_length=120)
    is_provisional: bool = True
    is_published: bool = True


class RoleAssignRequest(BaseModel):
    role_name: Literal["SUPER_ADMIN", "BUSINESS_ADMIN", "DOCTOR", "PATIENT", "CONTENT_EDITOR"]
    is_active: Optional[bool] = None
