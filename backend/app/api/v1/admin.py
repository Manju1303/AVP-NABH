from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import require_roles
from app.models.core import (
    AuditLog,
    BlogPost,
    Booking,
    Client,
    Hospital,
    ItServiceRequest,
    Lead,
    Notification,
    Project,
    Role,
    SiteSetting,
    Testimonial,
    User,
)
from app.models.medical import Doctor, DoctorConsultation, DoctorCredential, Patient
from app.models.nabh import Assessment
from app.schemas.schemas import (
    BlogPostCreate,
    ClientCreate,
    ConsultationAssignDoctor,
    DoctorVerificationRequest,
    ProjectCreate,
    RoleAssignRequest,
    SettingsUpdateRequest,
    StatusUpdate,
    TestimonialCreate,
)
from app.services.audit_service import log_audit

router = APIRouter(prefix="/admin", tags=["Admin Dashboard"])

ADMIN_OPS = require_roles(["SUPER_ADMIN", "BUSINESS_ADMIN"])
CONTENT_ROLES = require_roles(["SUPER_ADMIN", "BUSINESS_ADMIN", "CONTENT_EDITOR"])
SUPER_ONLY = require_roles(["SUPER_ADMIN"])


@router.get("/overview")
def get_admin_overview(
    current_user: User = Depends(CONTENT_ROLES),
    db: Session = Depends(get_db),
):
    """Aggregate live operational KPIs for the protected Admin Dashboard."""
    return {
        "total_leads": db.query(Lead).count(),
        "new_enquiries": db.query(Lead).filter(Lead.status == "NEW").count(),
        "consultation_requests": db.query(Booking).count(),
        "confirmed_appointments": db.query(Booking).filter(Booking.status == "CONFIRMED").count(),
        "assessment_submissions": db.query(Assessment).filter(Assessment.status == "SUBMITTED").count(),
        "registered_doctors": db.query(Doctor).count(),
        "verified_doctors": db.query(Doctor).filter(Doctor.verification_status == "APPROVED").count(),
        "patient_accounts": db.query(Patient).count(),
        "it_project_enquiries": db.query(ItServiceRequest).count(),
        "second_opinion_cases": db.query(DoctorConsultation).count(),
    }


@router.get("/leads")
def list_leads(current_user: User = Depends(ADMIN_OPS), db: Session = Depends(get_db)):
    rows = db.query(Lead).order_by(Lead.created_at.desc()).all()
    return [
        {
            "id": r.id,
            "contact_person": r.contact_person,
            "hospital_name": r.hospital_name,
            "phone": r.phone,
            "email": r.email,
            "location": r.location,
            "required_service": r.required_service,
            "message": r.message,
            "source_page": r.source_page,
            "status": r.status,
            "internal_notes": r.internal_notes,
            "created_at": r.created_at.isoformat(),
        }
        for r in rows
    ]


@router.patch("/leads/{lead_id}")
def update_lead_status(
    lead_id: int,
    payload: StatusUpdate,
    current_user: User = Depends(ADMIN_OPS),
    db: Session = Depends(get_db),
):
    lead = db.query(Lead).filter(Lead.id == lead_id).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found.")
    lead.status = payload.status
    if payload.internal_notes is not None:
        lead.internal_notes = payload.internal_notes
    db.commit()
    log_audit(
        db,
        action="LEAD_STATUS_UPDATED",
        resource_type="lead",
        resource_id=str(lead.id),
        details=f"status={lead.status}",
        actor_user_id=current_user.id,
    )
    return {"id": lead.id, "status": lead.status}


@router.get("/bookings")
def list_bookings(current_user: User = Depends(ADMIN_OPS), db: Session = Depends(get_db)):
    rows = db.query(Booking).order_by(Booking.created_at.desc()).all()
    return [
        {
            "id": r.id,
            "contact_person": r.contact_person,
            "hospital_name": r.hospital_name,
            "phone": r.phone,
            "email": r.email,
            "location": r.location,
            "service_name": r.service_name,
            "preferred_date": r.preferred_date,
            "preferred_time": r.preferred_time,
            "notes": r.notes,
            "status": r.status,
            "created_at": r.created_at.isoformat(),
        }
        for r in rows
    ]


@router.patch("/bookings/{booking_id}")
def update_booking_status(
    booking_id: int,
    payload: StatusUpdate,
    current_user: User = Depends(ADMIN_OPS),
    db: Session = Depends(get_db),
):
    b = db.query(Booking).filter(Booking.id == booking_id).first()
    if not b:
        raise HTTPException(status_code=404, detail="Booking not found.")
    b.status = payload.status
    db.commit()
    log_audit(
        db,
        action="BOOKING_STATUS_UPDATED",
        resource_type="booking",
        resource_id=str(b.id),
        details=f"status={b.status}",
        actor_user_id=current_user.id,
    )
    return {"id": b.id, "status": b.status}


@router.get("/it-requests")
def list_it_requests(current_user: User = Depends(ADMIN_OPS), db: Session = Depends(get_db)):
    rows = db.query(ItServiceRequest).order_by(ItServiceRequest.created_at.desc()).all()
    return [
        {
            "id": r.id,
            "contact_name": r.contact_name,
            "organization_name": r.organization_name,
            "email": r.email,
            "phone": r.phone,
            "solution_category": r.solution_category,
            "hospital_beds": r.hospital_beds,
            "target_timeline": r.target_timeline,
            "requirements": r.requirements,
            "status": r.status,
            "created_at": r.created_at.isoformat(),
        }
        for r in rows
    ]


@router.patch("/it-requests/{request_id}")
def update_it_request_status(
    request_id: int,
    payload: StatusUpdate,
    current_user: User = Depends(ADMIN_OPS),
    db: Session = Depends(get_db),
):
    r = db.query(ItServiceRequest).filter(ItServiceRequest.id == request_id).first()
    if not r:
        raise HTTPException(status_code=404, detail="IT request not found.")
    r.status = payload.status
    db.commit()
    return {"id": r.id, "status": r.status}


@router.get("/assessments")
def list_assessments(current_user: User = Depends(ADMIN_OPS), db: Session = Depends(get_db)):
    rows = db.query(Assessment).order_by(Assessment.created_at.desc()).all()
    return [
        {
            "id": a.id,
            "hospital_name": a.hospital.name if a.hospital else "",
            "city": a.hospital.city if a.hospital else "",
            "programme_name": a.template.programme_name if a.template else "",
            "status": a.status,
            "overall_score": a.overall_score,
            "readiness_band": a.readiness_band,
            "consultation_requested": a.consultation_requested,
            "created_at": a.created_at.isoformat(),
        }
        for a in rows
    ]


@router.get("/hospitals")
def list_hospitals(current_user: User = Depends(ADMIN_OPS), db: Session = Depends(get_db)):
    rows = db.query(Hospital).order_by(Hospital.created_at.desc()).all()
    return [
        {
            "id": h.id,
            "name": h.name,
            "facility_type": h.facility_type,
            "bed_count": h.bed_count,
            "city": h.city,
            "state": h.state,
            "contact_person": h.contact_person,
            "contact_email": h.contact_email,
            "contact_phone": h.contact_phone,
        }
        for h in rows
    ]


@router.get("/doctors")
def list_all_doctors_admin(current_user: User = Depends(ADMIN_OPS), db: Session = Depends(get_db)):
    rows = db.query(Doctor).order_by(Doctor.created_at.desc()).all()
    return [
        {
            "id": d.id,
            "slug": d.slug,
            "full_name": d.full_name,
            "qualification": d.qualification,
            "specialty": d.specialty,
            "registration_number": d.registration_number,
            "registration_council": d.registration_council,
            "verification_status": d.verification_status,
            "is_featured": d.is_featured,
            "credentials": [
                {"id": c.id, "document_reference": c.document_reference, "status": c.status}
                for c in d.credentials
            ],
        }
        for d in rows
    ]


@router.patch("/doctors/{doctor_id}/verify")
def verify_doctor(
    doctor_id: int,
    payload: DoctorVerificationRequest,
    current_user: User = Depends(ADMIN_OPS),
    db: Session = Depends(get_db),
):
    doc = db.query(Doctor).filter(Doctor.id == doctor_id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Doctor not found.")
    doc.verification_status = payload.verification_status
    if payload.is_featured is not None:
        doc.is_featured = payload.is_featured

    for cred in doc.credentials:
        cred.status = payload.verification_status
        cred.verified_by_user_id = current_user.id
        cred.verified_at = datetime.now(timezone.utc)

    db.commit()
    log_audit(
        db,
        action="DOCTOR_VERIFICATION_UPDATED",
        resource_type="doctor",
        resource_id=str(doc.id),
        details=f"status={doc.verification_status}",
        actor_user_id=current_user.id,
    )
    return {"id": doc.id, "verification_status": doc.verification_status}


@router.get("/patients")
def list_patients_admin(current_user: User = Depends(ADMIN_OPS), db: Session = Depends(get_db)):
    rows = db.query(Patient).order_by(Patient.created_at.desc()).all()
    return [
        {
            "id": p.id,
            "full_name": p.user.full_name if p.user else "",
            "email": p.user.email if p.user else "",
            "city": p.city,
            "consent_count": len(p.consents),
            "document_count": len(p.documents),
        }
        for p in rows
    ]


@router.get("/consultations")
def list_consultations_admin(current_user: User = Depends(ADMIN_OPS), db: Session = Depends(get_db)):
    rows = db.query(DoctorConsultation).order_by(DoctorConsultation.created_at.desc()).all()
    return [
        {
            "id": c.id,
            "patient_name": c.patient.user.full_name if c.patient and c.patient.user else "",
            "doctor_id": c.doctor_id,
            "doctor_name": c.doctor.full_name if c.doctor else "Unassigned",
            "specialty": c.specialty,
            "consultation_type": c.consultation_type,
            "status": c.status,
            "created_at": c.created_at.isoformat(),
        }
        for c in rows
    ]


@router.patch("/consultations/{consultation_id}/assign")
def assign_consultation_doctor(
    consultation_id: int,
    payload: ConsultationAssignDoctor,
    current_user: User = Depends(ADMIN_OPS),
    db: Session = Depends(get_db),
):
    c = db.query(DoctorConsultation).filter(DoctorConsultation.id == consultation_id).first()
    if not c:
        raise HTTPException(status_code=404, detail="Consultation not found.")
    doc = db.query(Doctor).filter(Doctor.id == payload.doctor_id, Doctor.verification_status == "APPROVED").first()
    if not doc:
        raise HTTPException(status_code=400, detail="Assigned doctor must be admin-verified (APPROVED).")
    c.doctor_id = doc.id
    if payload.status:
        c.status = payload.status
    db.commit()
    log_audit(
        db,
        action="CONSULTATION_ASSIGNED",
        resource_type="doctor_consultation",
        resource_id=str(c.id),
        details=f"doctor_id={doc.id}",
        actor_user_id=current_user.id,
    )
    return {"id": c.id, "doctor_id": c.doctor_id, "status": c.status}


# --- CMS: Projects, Clients, Testimonials, Blog ---
@router.get("/projects")
def admin_list_projects(current_user: User = Depends(CONTENT_ROLES), db: Session = Depends(get_db)):
    return [
        {
            "id": p.id,
            "slug": p.slug,
            "title": p.title,
            "client_name": p.client_name,
            "location": p.location,
            "category": p.category,
            "is_provisional": p.is_provisional,
            "is_published": p.is_published,
        }
        for p in db.query(Project).order_by(Project.id.desc()).all()
    ]


@router.post("/projects", status_code=status.HTTP_201_CREATED)
def admin_create_project(
    payload: ProjectCreate,
    current_user: User = Depends(CONTENT_ROLES),
    db: Session = Depends(get_db),
):
    p = Project(**payload.model_dump())
    db.add(p)
    db.commit()
    db.refresh(p)
    return {"id": p.id, "slug": p.slug}


@router.get("/clients")
def admin_list_clients(current_user: User = Depends(CONTENT_ROLES), db: Session = Depends(get_db)):
    return [
        {
            "id": c.id,
            "name": c.name,
            "city": c.city,
            "category": c.category,
            "is_provisional": c.is_provisional,
            "is_published": c.is_published,
        }
        for c in db.query(Client).order_by(Client.id.asc()).all()
    ]


@router.post("/clients", status_code=status.HTTP_201_CREATED)
def admin_create_client(
    payload: ClientCreate,
    current_user: User = Depends(CONTENT_ROLES),
    db: Session = Depends(get_db),
):
    c = Client(**payload.model_dump())
    db.add(c)
    db.commit()
    db.refresh(c)
    return {"id": c.id, "name": c.name}


@router.get("/testimonials")
def admin_list_testimonials(current_user: User = Depends(CONTENT_ROLES), db: Session = Depends(get_db)):
    return [
        {
            "id": t.id,
            "author_name": t.author_name,
            "role": t.role,
            "organization": t.organization,
            "quote": t.quote,
            "is_verified": t.is_verified,
        }
        for t in db.query(Testimonial).order_by(Testimonial.id.desc()).all()
    ]


@router.post("/testimonials", status_code=status.HTTP_201_CREATED)
def admin_create_testimonial(
    payload: TestimonialCreate,
    current_user: User = Depends(CONTENT_ROLES),
    db: Session = Depends(get_db),
):
    t = Testimonial(**payload.model_dump())
    db.add(t)
    db.commit()
    db.refresh(t)
    return {"id": t.id, "is_verified": t.is_verified}


@router.patch("/testimonials/{testimonial_id}/verify")
def admin_verify_testimonial(
    testimonial_id: int,
    verified: bool = True,
    current_user: User = Depends(ADMIN_OPS),
    db: Session = Depends(get_db),
):
    t = db.query(Testimonial).filter(Testimonial.id == testimonial_id).first()
    if not t:
        raise HTTPException(status_code=404, detail="Testimonial not found.")
    t.is_verified = verified
    db.commit()
    return {"id": t.id, "is_verified": t.is_verified}


@router.get("/blog")
def admin_list_blog(current_user: User = Depends(CONTENT_ROLES), db: Session = Depends(get_db)):
    return [
        {
            "id": b.id,
            "slug": b.slug,
            "title": b.title,
            "category": b.category,
            "is_published": b.is_published,
            "published_at": b.published_at.isoformat(),
        }
        for b in db.query(BlogPost).order_by(BlogPost.published_at.desc()).all()
    ]


@router.post("/blog", status_code=status.HTTP_201_CREATED)
def admin_create_blog(
    payload: BlogPostCreate,
    current_user: User = Depends(CONTENT_ROLES),
    db: Session = Depends(get_db),
):
    b = BlogPost(**payload.model_dump())
    db.add(b)
    db.commit()
    db.refresh(b)
    return {"id": b.id, "slug": b.slug}


# --- Notifications, Users, Business Settings & Audit Logs ---
@router.get("/notifications")
def admin_list_notifications(current_user: User = Depends(ADMIN_OPS), db: Session = Depends(get_db)):
    rows = db.query(Notification).order_by(Notification.created_at.desc()).limit(100).all()
    return [
        {
            "id": n.id,
            "recipient": n.recipient,
            "channel": n.channel,
            "subject": n.subject,
            "status": n.status,
            "created_at": n.created_at.isoformat(),
        }
        for n in rows
    ]


@router.get("/users")
def admin_list_users(current_user: User = Depends(SUPER_ONLY), db: Session = Depends(get_db)):
    rows = db.query(User).order_by(User.created_at.desc()).all()
    return [
        {
            "id": u.id,
            "email": u.email,
            "full_name": u.full_name,
            "role": u.role.name if u.role else "",
            "is_active": u.is_active,
        }
        for u in rows
    ]


@router.patch("/users/{user_id}/role")
def admin_update_user_role(
    user_id: int,
    payload: RoleAssignRequest,
    current_user: User = Depends(SUPER_ONLY),
    db: Session = Depends(get_db),
):
    u = db.query(User).filter(User.id == user_id).first()
    if not u:
        raise HTTPException(status_code=404, detail="User not found.")
    role = db.query(Role).filter(Role.name == payload.role_name).first()
    if not role:
        raise HTTPException(status_code=400, detail="Role not found.")
    u.role_id = role.id
    if payload.is_active is not None:
        u.is_active = payload.is_active
    db.commit()
    log_audit(
        db,
        action="USER_ROLE_UPDATED",
        resource_type="user",
        resource_id=str(u.id),
        details=f"role={role.name}",
        actor_user_id=current_user.id,
    )
    return {"id": u.id, "role": role.name, "is_active": u.is_active}


@router.get("/settings")
def admin_get_settings(current_user: User = Depends(ADMIN_OPS), db: Session = Depends(get_db)):
    rows = db.query(SiteSetting).order_by(SiteSetting.key.asc()).all()
    return {r.key: r.value for r in rows}


@router.put("/settings")
def admin_update_settings(
    payload: SettingsUpdateRequest,
    current_user: User = Depends(ADMIN_OPS),
    db: Session = Depends(get_db),
):
    for key, val in payload.settings.items():
        row = db.query(SiteSetting).filter(SiteSetting.key == key).first()
        if row:
            row.value = str(val)
        else:
            db.add(SiteSetting(key=key, value=str(val), is_public=True))
    db.commit()
    log_audit(
        db,
        action="SITE_SETTINGS_UPDATED",
        resource_type="site_setting",
        details=", ".join(payload.settings.keys()),
        actor_user_id=current_user.id,
    )
    return {"message": "Business settings saved."}


@router.get("/audit-logs")
def admin_list_audit_logs(current_user: User = Depends(ADMIN_OPS), db: Session = Depends(get_db)):
    rows = db.query(AuditLog).order_by(AuditLog.created_at.desc()).limit(200).all()
    return [
        {
            "id": a.id,
            "actor_user_id": a.actor_user_id,
            "action": a.action,
            "resource_type": a.resource_type,
            "resource_id": a.resource_id,
            "details": a.details,
            "created_at": a.created_at.isoformat(),
        }
        for a in rows
    ]
