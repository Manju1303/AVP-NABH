import re
from typing import List, Optional
from fastapi import APIRouter, Depends, File, Form, HTTPException, Request, Response, UploadFile, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import (
    decrypt_sensitive_text,
    encrypt_sensitive_text,
    get_current_user,
    require_roles,
)
from app.models.core import User
from app.models.medical import (
    Doctor,
    DoctorAvailability,
    DoctorConsultation,
    DoctorCredential,
    MedicalDocument,
    MedicalOpinion,
    Patient,
    PatientConsent,
)
from app.schemas.schemas import (
    ConsentCreateRequest,
    ConsultationCreateRequest,
    ConsultationFeedbackCreate,
    DoctorAvailabilityItem,
    DoctorOnboardingRequest,
    MedicalOpinionCreate,
    PatientProfileUpdate,
)
from app.services.audit_service import log_audit
from app.services.storage_service import read_private_medical_file, save_private_medical_file

router = APIRouter(prefix="/medical", tags=["Second Opinion Platform"])


def _slugify(value: str, user_id: int) -> str:
    base = re.sub(r"[^a-z0-9]+", "-", value.lower()).strip("-")
    return f"{base or 'doctor'}-{user_id}"


def _get_or_create_patient(db: Session, user: User) -> Patient:
    p = db.query(Patient).filter(Patient.user_id == user.id).first()
    if not p:
        p = Patient(user_id=user.id)
        db.add(p)
        db.commit()
        db.refresh(p)
    return p


# ---------------- PATIENT PORTAL ----------------
@router.get("/patient/profile")
def get_patient_profile(
    current_user: User = Depends(require_roles(["PATIENT"])),
    db: Session = Depends(get_db),
):
    p = _get_or_create_patient(db, current_user)
    return {
        "id": p.id,
        "full_name": current_user.full_name,
        "email": current_user.email,
        "phone": current_user.phone,
        "date_of_birth": p.date_of_birth,
        "gender": p.gender,
        "city": p.city,
        "emergency_contact": p.emergency_contact,
    }


@router.put("/patient/profile")
def update_patient_profile(
    payload: PatientProfileUpdate,
    current_user: User = Depends(require_roles(["PATIENT"])),
    db: Session = Depends(get_db),
):
    p = _get_or_create_patient(db, current_user)
    for field in ("date_of_birth", "gender", "city", "emergency_contact"):
        val = getattr(payload, field)
        if val is not None:
            setattr(p, field, val)
    db.commit()
    return {"message": "Patient profile updated."}


@router.post("/patient/consents", status_code=status.HTTP_201_CREATED)
def record_patient_consent(
    payload: ConsentCreateRequest,
    request: Request,
    current_user: User = Depends(require_roles(["PATIENT"])),
    db: Session = Depends(get_db),
):
    if not payload.accepted:
        raise HTTPException(status_code=400, detail="Consent acceptance must be true.")
    p = _get_or_create_patient(db, current_user)
    c = PatientConsent(
        patient_id=p.id,
        consent_type=payload.consent_type,
        consent_version=payload.consent_version,
        accepted=True,
        ip_address=request.client.host if request.client else "",
    )
    db.add(c)
    db.commit()
    db.refresh(c)
    log_audit(
        db,
        action="PATIENT_CONSENT_RECORDED",
        resource_type="patient_consent",
        resource_id=str(c.id),
        details=payload.consent_type,
        actor_user_id=current_user.id,
    )
    return {"id": c.id, "accepted_at": c.accepted_at.isoformat()}


@router.post("/patient/documents", status_code=status.HTTP_201_CREATED)
async def upload_medical_document(
    file: UploadFile = File(...),
    consultation_id: Optional[int] = Form(default=None),
    current_user: User = Depends(require_roles(["PATIENT"])),
    db: Session = Depends(get_db),
):
    """Upload a patient medical report to private access-controlled storage."""
    p = _get_or_create_patient(db, current_user)
    if consultation_id is not None:
        cons = (
            db.query(DoctorConsultation)
            .filter(DoctorConsultation.id == consultation_id, DoctorConsultation.patient_id == p.id)
            .first()
        )
        if not cons:
            raise HTTPException(status_code=404, detail="Target consultation not found for this patient.")

    storage_key, content_type, size = await save_private_medical_file(file, p.id)
    doc = MedicalDocument(
        patient_id=p.id,
        consultation_id=consultation_id,
        original_filename=file.filename or "report",
        storage_path=storage_key,
        content_type=content_type,
        file_size_bytes=size,
    )
    db.add(doc)
    db.commit()
    db.refresh(doc)

    log_audit(
        db,
        action="MEDICAL_DOCUMENT_UPLOADED",
        resource_type="medical_document",
        resource_id=str(doc.id),
        details=f"size={size}",
        actor_user_id=current_user.id,
    )
    return {
        "id": doc.id,
        "original_filename": doc.original_filename,
        "content_type": doc.content_type,
        "file_size_bytes": doc.file_size_bytes,
        "uploaded_at": doc.uploaded_at.isoformat(),
    }


@router.get("/patient/documents")
def list_patient_documents(
    current_user: User = Depends(require_roles(["PATIENT"])),
    db: Session = Depends(get_db),
):
    p = _get_or_create_patient(db, current_user)
    docs = (
        db.query(MedicalDocument)
        .filter(MedicalDocument.patient_id == p.id)
        .order_by(MedicalDocument.uploaded_at.desc())
        .all()
    )
    return [
        {
            "id": d.id,
            "original_filename": d.original_filename,
            "consultation_id": d.consultation_id,
            "file_size_bytes": d.file_size_bytes,
            "uploaded_at": d.uploaded_at.isoformat(),
        }
        for d in docs
    ]


@router.get("/documents/{doc_id}/download")
def download_medical_document(
    doc_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Securely download a medical document with strict RBAC and ownership verification."""
    doc = db.query(MedicalDocument).filter(MedicalDocument.id == doc_id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Medical document not found.")

    role_name = current_user.role.name if current_user.role else ""
    authorized = False

    if role_name in ("SUPER_ADMIN", "BUSINESS_ADMIN"):
        authorized = True
    elif role_name == "PATIENT" and current_user.patient_profile and doc.patient_id == current_user.patient_profile.id:
        authorized = True
    elif role_name == "DOCTOR" and current_user.doctor_profile and doc.consultation_id:
        cons = (
            db.query(DoctorConsultation)
            .filter(
                DoctorConsultation.id == doc.consultation_id,
                DoctorConsultation.doctor_id == current_user.doctor_profile.id,
            )
            .first()
        )
        if cons and current_user.doctor_profile.verification_status == "APPROVED":
            authorized = True

    if not authorized:
        raise HTTPException(status_code=403, detail="Access denied to private medical document.")

    data = read_private_medical_file(doc.storage_path)
    log_audit(
        db,
        action="MEDICAL_DOCUMENT_ACCESSED",
        resource_type="medical_document",
        resource_id=str(doc.id),
        actor_user_id=current_user.id,
    )
    return Response(
        content=data,
        media_type=doc.content_type,
        headers={"Content-Disposition": f'attachment; filename="{doc.original_filename}"'},
    )


@router.post("/patient/consultations", status_code=status.HTTP_201_CREATED)
def create_patient_consultation(
    payload: ConsultationCreateRequest,
    request: Request,
    current_user: User = Depends(require_roles(["PATIENT"])),
    db: Session = Depends(get_db),
):
    """Request a specialist second opinion with informed consent and encrypted clinical notes."""
    if not payload.consent_accepted:
        raise HTTPException(status_code=400, detail="Informed telemedicine consent is required.")

    p = _get_or_create_patient(db, current_user)
    if payload.doctor_id is not None:
        doc = (
            db.query(Doctor)
            .filter(Doctor.id == payload.doctor_id, Doctor.verification_status == "APPROVED")
            .first()
        )
        if not doc:
            raise HTTPException(status_code=404, detail="Selected verified specialist not found.")

    db.add(
        PatientConsent(
            patient_id=p.id,
            consent_type="SECOND_OPINION_INFORMED_CONSENT",
            consent_version="1.0",
            accepted=True,
            ip_address=request.client.host if request.client else "",
        )
    )

    cons = DoctorConsultation(
        patient_id=p.id,
        doctor_id=payload.doctor_id,
        specialty=payload.specialty,
        preferred_date=payload.preferred_date,
        chief_complaint_encrypted=encrypt_sensitive_text(payload.chief_complaint.strip()) or "",
        clinical_questions_encrypted=encrypt_sensitive_text(payload.clinical_questions.strip()) or "",
        consultation_type=payload.consultation_type,
        status="REQUESTED",
    )
    db.add(cons)
    db.commit()
    db.refresh(cons)

    log_audit(
        db,
        action="SECOND_OPINION_REQUESTED",
        resource_type="doctor_consultation",
        resource_id=str(cons.id),
        details=f"specialty={cons.specialty}",
        actor_user_id=current_user.id,
    )
    return {"id": cons.id, "status": cons.status}


@router.get("/patient/consultations")
def list_patient_consultations(
    current_user: User = Depends(require_roles(["PATIENT"])),
    db: Session = Depends(get_db),
):
    p = _get_or_create_patient(db, current_user)
    rows = (
        db.query(DoctorConsultation)
        .filter(DoctorConsultation.patient_id == p.id)
        .order_by(DoctorConsultation.created_at.desc())
        .all()
    )
    result = []
    for c in rows:
        result.append({
            "id": c.id,
            "specialty": c.specialty,
            "doctor_name": c.doctor.full_name if c.doctor else "Pending Assignment",
            "preferred_date": c.preferred_date,
            "consultation_type": c.consultation_type,
            "status": c.status,
            "chief_complaint": decrypt_sensitive_text(c.chief_complaint_encrypted),
            "clinical_questions": decrypt_sensitive_text(c.clinical_questions_encrypted),
            "patient_feedback": c.patient_feedback,
            "created_at": c.created_at.isoformat(),
            "opinions": [
                {
                    "id": op.id,
                    "doctor_name": op.doctor.full_name if op.doctor else "",
                    "opinion_summary": decrypt_sensitive_text(op.opinion_summary_encrypted),
                    "recommendations": decrypt_sensitive_text(op.recommendations_encrypted),
                    "authored_by_human_clinician": op.authored_by_human_clinician,
                    "issued_at": op.issued_at.isoformat(),
                }
                for op in c.opinions
            ],
        })
    return result


@router.post("/patient/consultations/{consultation_id}/feedback")
def submit_consultation_feedback(
    consultation_id: int,
    payload: ConsultationFeedbackCreate,
    current_user: User = Depends(require_roles(["PATIENT"])),
    db: Session = Depends(get_db),
):
    p = _get_or_create_patient(db, current_user)
    c = (
        db.query(DoctorConsultation)
        .filter(DoctorConsultation.id == consultation_id, DoctorConsultation.patient_id == p.id)
        .first()
    )
    if not c:
        raise HTTPException(status_code=404, detail="Consultation not found.")
    c.patient_feedback = payload.feedback.strip()
    db.commit()
    return {"message": "Feedback saved."}


# ---------------- DOCTOR PORTAL ----------------
@router.post("/doctor/onboard", status_code=status.HTTP_201_CREATED)
def submit_doctor_onboarding(
    payload: DoctorOnboardingRequest,
    current_user: User = Depends(require_roles(["DOCTOR"])),
    db: Session = Depends(get_db),
):
    """Submit doctor qualifications and medical registration for admin verification."""
    existing = db.query(Doctor).filter(Doctor.user_id == current_user.id).first()
    if existing:
        existing.full_name = payload.full_name.strip()
        existing.qualification = payload.qualification.strip()
        existing.specialty = payload.specialty.strip()
        existing.registration_number = payload.registration_number.strip()
        existing.registration_council = payload.registration_council.strip()
        existing.experience_years = payload.experience_years
        existing.bio = payload.bio.strip()
        existing.languages = payload.languages.strip()
        existing.consultation_mode = payload.consultation_mode.strip()
        existing.verification_status = "PENDING"
        doc = existing
    else:
        doc = Doctor(
            user_id=current_user.id,
            slug=_slugify(payload.full_name, current_user.id),
            full_name=payload.full_name.strip(),
            qualification=payload.qualification.strip(),
            specialty=payload.specialty.strip(),
            registration_number=payload.registration_number.strip(),
            registration_council=payload.registration_council.strip(),
            experience_years=payload.experience_years,
            bio=payload.bio.strip(),
            languages=payload.languages.strip(),
            consultation_mode=payload.consultation_mode.strip(),
            verification_status="PENDING",
        )
        db.add(doc)
        db.flush()

    db.add(
        DoctorCredential(
            doctor_id=doc.id,
            credential_type="MEDICAL_COUNCIL_REGISTRATION",
            document_reference=payload.credential_reference.strip(),
            issuing_authority=payload.registration_council.strip(),
            status="PENDING",
        )
    )
    db.commit()
    db.refresh(doc)

    log_audit(
        db,
        action="DOCTOR_CREDENTIAL_SUBMITTED",
        resource_type="doctor",
        resource_id=str(doc.id),
        details=f"reg={doc.registration_number}",
        actor_user_id=current_user.id,
    )
    return {"id": doc.id, "verification_status": doc.verification_status, "slug": doc.slug}


@router.get("/doctor/profile")
def get_doctor_portal_profile(
    current_user: User = Depends(require_roles(["DOCTOR"])),
    db: Session = Depends(get_db),
):
    doc = db.query(Doctor).filter(Doctor.user_id == current_user.id).first()
    if not doc:
        return {"profile": None}
    return {
        "profile": {
            "id": doc.id,
            "slug": doc.slug,
            "full_name": doc.full_name,
            "qualification": doc.qualification,
            "specialty": doc.specialty,
            "registration_number": doc.registration_number,
            "registration_council": doc.registration_council,
            "experience_years": doc.experience_years,
            "bio": doc.bio,
            "languages": doc.languages,
            "consultation_mode": doc.consultation_mode,
            "verification_status": doc.verification_status,
            "availability": [
                {
                    "day_of_week": a.day_of_week,
                    "start_time": a.start_time,
                    "end_time": a.end_time,
                    "is_available": a.is_available,
                }
                for a in doc.availability
            ],
        }
    }


@router.put("/doctor/availability")
def update_doctor_availability(
    slots: List[DoctorAvailabilityItem],
    current_user: User = Depends(require_roles(["DOCTOR"])),
    db: Session = Depends(get_db),
):
    doc = db.query(Doctor).filter(Doctor.user_id == current_user.id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Submit doctor profile first.")

    db.query(DoctorAvailability).filter(DoctorAvailability.doctor_id == doc.id).delete()
    for s in slots:
        db.add(
            DoctorAvailability(
                doctor_id=doc.id,
                day_of_week=s.day_of_week,
                start_time=s.start_time,
                end_time=s.end_time,
                is_available=s.is_available,
            )
        )
    db.commit()
    return {"message": "Availability schedule updated."}


@router.get("/doctor/consultations")
def list_doctor_assigned_consultations(
    current_user: User = Depends(require_roles(["DOCTOR"])),
    db: Session = Depends(get_db),
):
    doc = db.query(Doctor).filter(Doctor.user_id == current_user.id).first()
    if not doc:
        return []
    if doc.verification_status != "APPROVED":
        return []

    rows = (
        db.query(DoctorConsultation)
        .filter(DoctorConsultation.doctor_id == doc.id)
        .order_by(DoctorConsultation.created_at.desc())
        .all()
    )
    out = []
    for c in rows:
        docs = (
            db.query(MedicalDocument)
            .filter(MedicalDocument.consultation_id == c.id)
            .all()
        )
        out.append({
            "id": c.id,
            "patient_name": c.patient.user.full_name if c.patient and c.patient.user else "Patient",
            "specialty": c.specialty,
            "preferred_date": c.preferred_date,
            "status": c.status,
            "chief_complaint": decrypt_sensitive_text(c.chief_complaint_encrypted),
            "clinical_questions": decrypt_sensitive_text(c.clinical_questions_encrypted),
            "documents": [
                {"id": d.id, "original_filename": d.original_filename} for d in docs
            ],
            "opinions": [
                {
                    "id": op.id,
                    "opinion_summary": decrypt_sensitive_text(op.opinion_summary_encrypted),
                    "recommendations": decrypt_sensitive_text(op.recommendations_encrypted),
                    "issued_at": op.issued_at.isoformat(),
                }
                for op in c.opinions
            ],
        })
    return out


@router.post("/doctor/consultations/{consultation_id}/opinion", status_code=status.HTTP_201_CREATED)
def submit_medical_opinion(
    consultation_id: int,
    payload: MedicalOpinionCreate,
    current_user: User = Depends(require_roles(["DOCTOR"])),
    db: Session = Depends(get_db),
):
    """Submit a clinician-authored second opinion for an assigned case."""
    doc = db.query(Doctor).filter(Doctor.user_id == current_user.id).first()
    if not doc or doc.verification_status != "APPROVED":
        raise HTTPException(status_code=403, detail="Only admin-verified specialists can submit opinions.")

    c = (
        db.query(DoctorConsultation)
        .filter(DoctorConsultation.id == consultation_id, DoctorConsultation.doctor_id == doc.id)
        .first()
    )
    if not c:
        raise HTTPException(status_code=404, detail="Assigned consultation not found.")

    opinion = MedicalOpinion(
        consultation_id=c.id,
        doctor_id=doc.id,
        opinion_summary_encrypted=encrypt_sensitive_text(payload.opinion_summary.strip()) or "",
        recommendations_encrypted=encrypt_sensitive_text(payload.recommendations.strip()) or "",
        authored_by_human_clinician=True,
    )
    db.add(opinion)
    c.status = "OPINION_ISSUED"
    db.commit()
    db.refresh(opinion)

    log_audit(
        db,
        action="MEDICAL_OPINION_ISSUED",
        resource_type="medical_opinion",
        resource_id=str(opinion.id),
        details=f"consultation_id={c.id}",
        actor_user_id=current_user.id,
    )
    return {"id": opinion.id, "status": c.status}
