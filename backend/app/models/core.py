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


class Role(Base):
    __tablename__ = "roles"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(50), unique=True, nullable=False, index=True)
    description = Column(String(255), nullable=False, default="")

    users = relationship("User", back_populates="role")


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, nullable=False, index=True)
    full_name = Column(String(160), nullable=False)
    phone = Column(String(40), nullable=True)
    password_hash = Column(String(255), nullable=False)
    role_id = Column(Integer, ForeignKey("roles.id", ondelete="RESTRICT"), nullable=False, index=True)
    is_active = Column(Boolean, nullable=False, default=True)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)
    updated_at = Column(DateTime(timezone=True), default=utcnow, onupdate=utcnow, nullable=False)

    role = relationship("Role", back_populates="users")
    doctor_profile = relationship("Doctor", back_populates="user", uselist=False)
    patient_profile = relationship("Patient", back_populates="user", uselist=False)


class Hospital(Base):
    __tablename__ = "hospitals"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False, index=True)
    facility_type = Column(String(100), nullable=False, default="Multi-Speciality Hospital")
    bed_count = Column(Integer, nullable=False, default=30)
    city = Column(String(120), nullable=False, index=True)
    district = Column(String(120), nullable=False, default="")
    state = Column(String(120), nullable=False, default="Tamil Nadu")
    contact_person = Column(String(160), nullable=False)
    contact_email = Column(String(255), nullable=False)
    contact_phone = Column(String(40), nullable=False)
    owner_user_id = Column(Integer, ForeignKey("users.id", ondelete="SET NULL"), nullable=True, index=True)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)

    assessments = relationship("Assessment", back_populates="hospital")


class Lead(Base):
    __tablename__ = "leads"

    id = Column(Integer, primary_key=True, index=True)
    contact_person = Column(String(160), nullable=False)
    hospital_name = Column(String(200), nullable=False, default="")
    phone = Column(String(40), nullable=False)
    email = Column(String(255), nullable=False, index=True)
    location = Column(String(160), nullable=False)
    required_service = Column(String(180), nullable=False, index=True)
    message = Column(Text, nullable=False, default="")
    consent_accepted = Column(Boolean, nullable=False, default=False)
    source_page = Column(String(200), nullable=False, default="/")
    status = Column(String(30), nullable=False, default="NEW", index=True)
    internal_notes = Column(Text, nullable=False, default="")
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False, index=True)


class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)
    contact_person = Column(String(160), nullable=False)
    hospital_name = Column(String(200), nullable=False, default="")
    phone = Column(String(40), nullable=False)
    email = Column(String(255), nullable=False, index=True)
    location = Column(String(160), nullable=False)
    service_name = Column(String(180), nullable=False)
    preferred_date = Column(String(20), nullable=False, index=True)
    preferred_time = Column(String(40), nullable=False)
    notes = Column(Text, nullable=False, default="")
    consent_accepted = Column(Boolean, nullable=False, default=False)
    status = Column(String(30), nullable=False, default="NEW", index=True)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False, index=True)


class ItServiceRequest(Base):
    __tablename__ = "it_service_requests"

    id = Column(Integer, primary_key=True, index=True)
    contact_name = Column(String(160), nullable=False)
    organization_name = Column(String(200), nullable=False, default="")
    email = Column(String(255), nullable=False, index=True)
    phone = Column(String(40), nullable=False)
    solution_category = Column(String(160), nullable=False, index=True)
    hospital_beds = Column(Integer, nullable=True)
    target_timeline = Column(String(80), nullable=False, default="1–3 Months")
    requirements = Column(Text, nullable=False)
    consent_accepted = Column(Boolean, nullable=False, default=False)
    status = Column(String(30), nullable=False, default="NEW", index=True)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)


class Service(Base):
    __tablename__ = "services"

    id = Column(Integer, primary_key=True, index=True)
    slug = Column(String(120), unique=True, nullable=False, index=True)
    title = Column(String(200), nullable=False)
    division_number = Column(String(10), nullable=False, default="01")
    summary = Column(Text, nullable=False)
    is_active = Column(Boolean, nullable=False, default=True)
    display_order = Column(Integer, nullable=False, default=1)


class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    slug = Column(String(160), unique=True, nullable=False, index=True)
    title = Column(String(255), nullable=False)
    client_name = Column(String(200), nullable=False)
    location = Column(String(160), nullable=False)
    category = Column(String(120), nullable=False)
    summary = Column(Text, nullable=False)
    is_provisional = Column(Boolean, nullable=False, default=True)
    is_published = Column(Boolean, nullable=False, default=True)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)


class Client(Base):
    __tablename__ = "clients"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False, unique=True)
    city = Column(String(120), nullable=False, default="Tamil Nadu")
    category = Column(String(120), nullable=False, default="Hospital")
    is_provisional = Column(Boolean, nullable=False, default=True)
    is_published = Column(Boolean, nullable=False, default=True)


class Testimonial(Base):
    __tablename__ = "testimonials"

    id = Column(Integer, primary_key=True, index=True)
    author_name = Column(String(160), nullable=False)
    role = Column(String(160), nullable=False)
    organization = Column(String(200), nullable=False)
    quote = Column(Text, nullable=False)
    is_verified = Column(Boolean, nullable=False, default=False, index=True)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)


class BlogPost(Base):
    __tablename__ = "blog_posts"

    id = Column(Integer, primary_key=True, index=True)
    slug = Column(String(200), unique=True, nullable=False, index=True)
    title = Column(String(255), nullable=False)
    category = Column(String(120), nullable=False, index=True)
    excerpt = Column(Text, nullable=False)
    content = Column(Text, nullable=False)
    author_name = Column(String(160), nullable=False)
    seo_title = Column(String(255), nullable=False, default="")
    seo_description = Column(String(320), nullable=False, default="")
    is_published = Column(Boolean, nullable=False, default=True, index=True)
    published_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)


class SiteSetting(Base):
    __tablename__ = "site_settings"

    id = Column(Integer, primary_key=True, index=True)
    key = Column(String(120), unique=True, nullable=False, index=True)
    value = Column(Text, nullable=False, default="")
    is_public = Column(Boolean, nullable=False, default=True)
    updated_at = Column(DateTime(timezone=True), default=utcnow, onupdate=utcnow, nullable=False)


class Notification(Base):
    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True, index=True)
    recipient = Column(String(255), nullable=False)
    channel = Column(String(40), nullable=False, default="email")
    subject = Column(String(255), nullable=False)
    body = Column(Text, nullable=False)
    status = Column(String(40), nullable=False, default="QUEUED")
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)


class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, index=True)
    actor_user_id = Column(Integer, ForeignKey("users.id", ondelete="SET NULL"), nullable=True, index=True)
    action = Column(String(120), nullable=False, index=True)
    resource_type = Column(String(120), nullable=False)
    resource_id = Column(String(120), nullable=False, default="")
    details = Column(Text, nullable=False, default="")
    ip_address = Column(String(80), nullable=False, default="")
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False, index=True)
