from datetime import datetime, timezone
from sqlalchemy import Boolean, Column, DateTime, Integer, String, Text
from app.core.database import Base


def utcnow():
    return datetime.now(timezone.utc)


class Lead(Base):
    __tablename__ = "leads"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String(160), nullable=False)
    organisation_name = Column(String(200), nullable=False, default="")
    phone = Column(String(40), nullable=False)
    email = Column(String(255), nullable=False, index=True)
    city = Column(String(160), nullable=False)
    required_service = Column(String(180), nullable=False, index=True)
    message = Column(Text, nullable=False, default="")
    consent_accepted = Column(Boolean, nullable=False, default=False)
    source_page = Column(String(200), nullable=False, default="/")
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False, index=True)


class Notification(Base):
    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True, index=True)
    recipient = Column(String(255), nullable=False)
    channel = Column(String(40), nullable=False, default="email")
    subject = Column(String(255), nullable=False)
    body = Column(Text, nullable=False)
    status = Column(String(40), nullable=False, default="LOGGED")
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)


class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, index=True)
    action = Column(String(120), nullable=False, index=True)
    resource_type = Column(String(120), nullable=False)
    resource_id = Column(String(120), nullable=False, default="")
    details = Column(Text, nullable=False, default="")
    ip_address = Column(String(80), nullable=False, default="")
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False, index=True)
