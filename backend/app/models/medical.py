from datetime import datetime, timezone
from sqlalchemy import (
    Boolean,
    Column,
    DateTime,
    ForeignKey,
    Integer,
    String,
    Text,
)
from sqlalchemy.orm import relationship
from app.core.database import Base


def utcnow():
    return datetime.now(timezone.utc)


class DoctorSpecialty(Base):
    __tablename__ = "doctor_specialties"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), unique=True, nullable=False, index=True)
    description = Column(Text, nullable=False, default="")
    is_active = Column(Boolean, nullable=False, default=True)


class Doctor(Base):
    __tablename__ = "doctors"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True, nullable=False, index=True)
    slug = Column(String(180), unique=True, nullable=False, index=True)
    full_name = Column(String(160), nullable=False)
    qualification = Column(String(200), nullable=False)
    specialty = Column(String(120), nullable=False, index=True)
    registration_number = Column(String(120), nullable=False)
    registration_council = Column(String(180), nullable=False)
    experience_years = Column(Integer, nullable=True)
    bio = Column(Text, nullable=False, default="")
    languages = Column(String(200), nullable=False, default="English, Tamil")
    consultation_mode = Column(String(80), nullable=False, default="Written Second Opinion")
    verification_status = Column(String(30), nullable=False, default="PENDING", index=True)  # PENDING, APPROVED, REJECTED
    is_featured = Column(Boolean, nullable=False, default=False)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)

    user = relationship("User", back_populates="doctor_profile")
    credentials = relationship("DoctorCredential", back_populates="doctor", cascade="all, delete-orphan")
    availability = relationship("DoctorAvailability", back_populates="doctor", cascade="all, delete-orphan")


class DoctorCredential(Base):
    __tablename__ = "doctor_credentials"

    id = Column(Integer, primary_key=True, index=True)
    doctor_id = Column(Integer, ForeignKey("doctors.id", ondelete="CASCADE"), nullable=False, index=True)
    credential_type = Column(String(120), nullable=False)
    document_reference = Column(String(255), nullable=False)
    issuing_authority = Column(String(200), nullable=False, default="")
    verified_by_user_id = Column(Integer, ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    verified_at = Column(DateTime(timezone=True), nullable=True)
    status = Column(String(30), nullable=False, default="PENDING")

    doctor = relationship("Doctor", back_populates="credentials")


class DoctorAvailability(Base):
    __tablename__ = "doctor_availability"

    id = Column(Integer, primary_key=True, index=True)
    doctor_id = Column(Integer, ForeignKey("doctors.id", ondelete="CASCADE"), nullable=False, index=True)
    day_of_week = Column(String(20), nullable=False)
    start_time = Column(String(20), nullable=False)
    end_time = Column(String(20), nullable=False)
    is_available = Column(Boolean, nullable=False, default=True)

    doctor = relationship("Doctor", back_populates="availability")


class Patient(Base):
    __tablename__ = "patients"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True, nullable=False, index=True)
    date_of_birth = Column(String(20), nullable=True)
    gender = Column(String(30), nullable=True)
    city = Column(String(120), nullable=True)
    emergency_contact = Column(String(120), nullable=True)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)

    user = relationship("User", back_populates="patient_profile")
    consents = relationship("PatientConsent", back_populates="patient", cascade="all, delete-orphan")
    documents = relationship("MedicalDocument", back_populates="patient", cascade="all, delete-orphan")


class PatientConsent(Base):
    __tablename__ = "patient_consents"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id", ondelete="CASCADE"), nullable=False, index=True)
    consent_type = Column(String(80), nullable=False)
    consent_version = Column(String(30), nullable=False, default="1.0")
    accepted = Column(Boolean, nullable=False, default=True)
    ip_address = Column(String(80), nullable=False, default="")
    accepted_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)

    patient = relationship("Patient", back_populates="consents")


class MedicalDocument(Base):
    __tablename__ = "medical_documents"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id", ondelete="CASCADE"), nullable=False, index=True)
    consultation_id = Column(Integer, ForeignKey("doctor_consultations.id", ondelete="SET NULL"), nullable=True, index=True)
    original_filename = Column(String(255), nullable=False)
    storage_path = Column(String(500), nullable=False)
    content_type = Column(String(120), nullable=False)
    file_size_bytes = Column(Integer, nullable=False)
    uploaded_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)

    patient = relationship("Patient", back_populates="documents")


class DoctorConsultation(Base):
    __tablename__ = "doctor_consultations"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id", ondelete="CASCADE"), nullable=False, index=True)
    doctor_id = Column(Integer, ForeignKey("doctors.id", ondelete="SET NULL"), nullable=True, index=True)
    specialty = Column(String(120), nullable=False, index=True)
    preferred_date = Column(String(20), nullable=True)
    chief_complaint_encrypted = Column(Text, nullable=False)
    clinical_questions_encrypted = Column(Text, nullable=False, default="")
    consultation_type = Column(String(50), nullable=False, default="WRITTEN_SECOND_OPINION")
    status = Column(String(40), nullable=False, default="REQUESTED", index=True)
    patient_feedback = Column(Text, nullable=False, default="")
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)
    updated_at = Column(DateTime(timezone=True), default=utcnow, onupdate=utcnow, nullable=False)

    patient = relationship("Patient")
    doctor = relationship("Doctor")
    opinions = relationship("MedicalOpinion", back_populates="consultation", cascade="all, delete-orphan")


class MedicalOpinion(Base):
    __tablename__ = "medical_opinions"

    id = Column(Integer, primary_key=True, index=True)
    consultation_id = Column(Integer, ForeignKey("doctor_consultations.id", ondelete="CASCADE"), nullable=False, index=True)
    doctor_id = Column(Integer, ForeignKey("doctors.id", ondelete="RESTRICT"), nullable=False, index=True)
    opinion_summary_encrypted = Column(Text, nullable=False)
    recommendations_encrypted = Column(Text, nullable=False, default="")
    authored_by_human_clinician = Column(Boolean, nullable=False, default=True)
    issued_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)

    consultation = relationship("DoctorConsultation", back_populates="opinions")
    doctor = relationship("Doctor")


class ConsultationPayment(Base):
    __tablename__ = "consultation_payments"

    id = Column(Integer, primary_key=True, index=True)
    consultation_id = Column(Integer, ForeignKey("doctor_consultations.id", ondelete="CASCADE"), nullable=False, index=True)
    provider = Column(String(40), nullable=False, default="razorpay")
    order_reference = Column(String(160), nullable=False, default="")
    payment_reference = Column(String(160), nullable=False, default="")
    amount_inr = Column(Integer, nullable=False, default=0)
    status = Column(String(40), nullable=False, default="DISABLED")
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)
