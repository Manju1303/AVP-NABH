from datetime import datetime, timezone
from sqlalchemy import (
    Boolean,
    Column,
    DateTime,
    Float,
    ForeignKey,
    Integer,
    String,
    Text,
)
from sqlalchemy.orm import relationship
from app.core.database import Base


def utcnow():
    return datetime.now(timezone.utc)


class AssessmentTemplate(Base):
    __tablename__ = "assessment_templates"

    id = Column(Integer, primary_key=True, index=True)
    programme_code = Column(String(60), nullable=False, index=True)
    programme_name = Column(String(200), nullable=False)
    version = Column(String(40), nullable=False, default="2026.1")
    description = Column(Text, nullable=False, default="")
    is_active = Column(Boolean, nullable=False, default=True)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)

    sections = relationship(
        "AssessmentSection",
        back_populates="template",
        order_by="AssessmentSection.order_index",
        cascade="all, delete-orphan",
    )


class AssessmentSection(Base):
    __tablename__ = "assessment_sections"

    id = Column(Integer, primary_key=True, index=True)
    template_id = Column(Integer, ForeignKey("assessment_templates.id", ondelete="CASCADE"), nullable=False, index=True)
    code = Column(String(40), nullable=False)
    title = Column(String(200), nullable=False)
    description = Column(Text, nullable=False, default="")
    order_index = Column(Integer, nullable=False, default=1)

    template = relationship("AssessmentTemplate", back_populates="sections")
    questions = relationship(
        "AssessmentQuestion",
        back_populates="section",
        order_by="AssessmentQuestion.order_index",
        cascade="all, delete-orphan",
    )


class AssessmentQuestion(Base):
    __tablename__ = "assessment_questions"

    id = Column(Integer, primary_key=True, index=True)
    section_id = Column(Integer, ForeignKey("assessment_sections.id", ondelete="CASCADE"), nullable=False, index=True)
    code = Column(String(40), nullable=False)
    question_text = Column(Text, nullable=False)
    guidance = Column(Text, nullable=False, default="")
    required_document = Column(String(255), nullable=False, default="")
    weight = Column(Integer, nullable=False, default=1)
    order_index = Column(Integer, nullable=False, default=1)

    section = relationship("AssessmentSection", back_populates="questions")


class Assessment(Base):
    __tablename__ = "assessments"

    id = Column(Integer, primary_key=True, index=True)
    hospital_id = Column(Integer, ForeignKey("hospitals.id", ondelete="CASCADE"), nullable=False, index=True)
    template_id = Column(Integer, ForeignKey("assessment_templates.id", ondelete="RESTRICT"), nullable=False, index=True)
    status = Column(String(40), nullable=False, default="IN_PROGRESS", index=True)
    overall_score = Column(Float, nullable=False, default=0.0)
    readiness_band = Column(String(80), nullable=False, default="Preliminary")
    consultation_requested = Column(Boolean, nullable=False, default=False)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)
    submitted_at = Column(DateTime(timezone=True), nullable=True)

    hospital = relationship("Hospital", back_populates="assessments")
    template = relationship("AssessmentTemplate")
    answers = relationship("AssessmentAnswer", back_populates="assessment", cascade="all, delete-orphan")
    reports = relationship("AssessmentReport", back_populates="assessment", cascade="all, delete-orphan")


class AssessmentAnswer(Base):
    __tablename__ = "assessment_answers"

    id = Column(Integer, primary_key=True, index=True)
    assessment_id = Column(Integer, ForeignKey("assessments.id", ondelete="CASCADE"), nullable=False, index=True)
    question_id = Column(Integer, ForeignKey("assessment_questions.id", ondelete="CASCADE"), nullable=False, index=True)
    compliance_status = Column(String(30), nullable=False, default="NON_COMPLIANT")  # COMPLIANT, PARTIAL, NON_COMPLIANT, NA
    notes = Column(Text, nullable=False, default="")
    document_available = Column(Boolean, nullable=False, default=False)
    updated_at = Column(DateTime(timezone=True), default=utcnow, onupdate=utcnow, nullable=False)

    assessment = relationship("Assessment", back_populates="answers")
    question = relationship("AssessmentQuestion")


class AssessmentReport(Base):
    __tablename__ = "assessment_reports"

    id = Column(Integer, primary_key=True, index=True)
    assessment_id = Column(Integer, ForeignKey("assessments.id", ondelete="CASCADE"), nullable=False, index=True)
    summary_json = Column(Text, nullable=False, default="{}")
    gap_count = Column(Integer, nullable=False, default=0)
    missing_documents_json = Column(Text, nullable=False, default="[]")
    recommendations_json = Column(Text, nullable=False, default="[]")
    disclaimer_text = Column(Text, nullable=False)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)

    assessment = relationship("Assessment", back_populates="reports")
