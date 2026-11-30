from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy import or_
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.rate_limit import limiter
from app.models.core import (
    BlogPost,
    Booking,
    Client,
    ItServiceRequest,
    Lead,
    Project,
    SiteSetting,
    Testimonial,
)
from app.models.medical import Doctor
from app.schemas.schemas import (
    BookingCreate,
    ItRequestCreate,
    LeadCreate,
    PublicSettingsResponse,
)
from app.services.audit_service import log_audit
from app.services.email_service import send_and_log_email

router = APIRouter(tags=["Public"])


def _get_settings_dict(db: Session) -> dict[str, str]:
    rows = db.query(SiteSetting).filter(SiteSetting.is_public.is_(True)).all()
    return {r.key: r.value for r in rows}


@router.get("/settings/public", response_model=PublicSettingsResponse)
def get_public_settings(db: Session = Depends(get_db)):
    """Return configurable business contact details and feature flags."""
    cfg = _get_settings_dict(db)
    return PublicSettingsResponse(
        business_name=cfg.get("business_name", "AVP DigiCare Consulting Services"),
        brand_name=cfg.get("brand_name", "AVP DigiCare"),
        tagline=cfg.get("tagline", "Healthcare Excellence. Technology. Better Patient Care."),
        primary_phone=cfg.get("primary_phone", ""),
        secondary_phone=cfg.get("secondary_phone", ""),
        whatsapp_number=cfg.get("whatsapp_number", ""),
        contact_email=cfg.get("contact_email", "avpdigicare@gmail.com"),
        office_address=cfg.get("office_address", "Kavindapadi, Bhavani Taluk, Erode District, Tamil Nadu, India"),
        telemedicine_enabled=cfg.get("telemedicine_enabled", "false").lower() == "true",
        payments_enabled=cfg.get("payments_enabled", "false").lower() == "true",
        phone_verified=cfg.get("phone_verified", "false").lower() == "true",
    )


@router.post("/leads", status_code=status.HTTP_201_CREATED)
@limiter.limit("20/minute")
def create_lead(payload: LeadCreate, request: Request, db: Session = Depends(get_db)):
    """Store a verified consent-backed hospital or service enquiry."""
    if not payload.consent_accepted:
        raise HTTPException(status_code=400, detail="Privacy consent is required before submitting an enquiry.")

    lead = Lead(
        contact_person=payload.contact_person.strip(),
        hospital_name=payload.hospital_name.strip(),
        phone=payload.phone.strip(),
        email=payload.email.lower(),
        location=payload.location.strip(),
        required_service=payload.required_service.strip(),
        message=payload.message.strip(),
        consent_accepted=True,
        source_page=payload.source_page,
        status="NEW",
    )
    db.add(lead)
    db.commit()
    db.refresh(lead)

    cfg = _get_settings_dict(db)
    notify_to = cfg.get("contact_email", "avpdigicare@gmail.com")
    send_and_log_email(
        db,
        recipient=notify_to,
        subject=f"New AVP DigiCare Enquiry: {lead.required_service}",
        body_text=(
            f"Contact: {lead.contact_person}\n"
            f"Hospital: {lead.hospital_name}\n"
            f"Location: {lead.location}\n"
            f"Email: {lead.email} | Phone: {lead.phone}\n"
            f"Message: {lead.message}"
        ),
    )
    log_audit(
        db,
        action="LEAD_CREATED",
        resource_type="lead",
        resource_id=str(lead.id),
        details=f"service={lead.required_service}",
        ip_address=request.client.host if request.client else "",
    )
    return {"id": lead.id, "status": lead.status, "message": "Enquiry recorded successfully."}


@router.post("/bookings", status_code=status.HTTP_201_CREATED)
@limiter.limit("15/minute")
def create_booking(payload: BookingCreate, request: Request, db: Session = Depends(get_db)):
    """Create a consultation booking request with workflow status NEW."""
    if not payload.consent_accepted:
        raise HTTPException(status_code=400, detail="Privacy consent is required for consultation booking.")

    booking = Booking(
        contact_person=payload.contact_person.strip(),
        hospital_name=payload.hospital_name.strip(),
        phone=payload.phone.strip(),
        email=payload.email.lower(),
        location=payload.location.strip(),
        service_name=payload.service_name.strip(),
        preferred_date=payload.preferred_date,
        preferred_time=payload.preferred_time,
        notes=payload.notes.strip(),
        consent_accepted=True,
        status="NEW",
    )
    db.add(booking)
    db.commit()
    db.refresh(booking)

    send_and_log_email(
        db,
        recipient=booking.email,
        subject=f"Consultation Request Received — {booking.service_name}",
        body_text=(
            f"Dear {booking.contact_person},\n\n"
            f"We have received your consultation booking request for {booking.service_name} "
            f"on {booking.preferred_date} at {booking.preferred_time}. Current status: NEW.\n"
            f"Our consulting coordinator will confirm your schedule shortly.\n\n"
            f"AVP DigiCare Consulting Services"
        ),
    )
    log_audit(
        db,
        action="BOOKING_CREATED",
        resource_type="booking",
        resource_id=str(booking.id),
        details=f"service={booking.service_name} date={booking.preferred_date}",
        ip_address=request.client.host if request.client else "",
    )
    return {"id": booking.id, "status": booking.status, "message": "Consultation booking created."}


@router.post("/it-requests", status_code=status.HTTP_201_CREATED)
@limiter.limit("15/minute")
def create_it_request(payload: ItRequestCreate, request: Request, db: Session = Depends(get_db)):
    """Create an IT Solutions / HMS / AI automation project enquiry."""
    if not payload.consent_accepted:
        raise HTTPException(status_code=400, detail="Privacy consent is required.")

    item = ItServiceRequest(
        contact_name=payload.contact_name.strip(),
        organization_name=payload.organization_name.strip(),
        email=payload.email.lower(),
        phone=payload.phone.strip(),
        solution_category=payload.solution_category.strip(),
        hospital_beds=payload.hospital_beds,
        target_timeline=payload.target_timeline,
        requirements=payload.requirements.strip(),
        consent_accepted=True,
        status="NEW",
    )
    db.add(item)
    db.commit()
    db.refresh(item)

    log_audit(
        db,
        action="IT_REQUEST_CREATED",
        resource_type="it_service_request",
        resource_id=str(item.id),
        details=f"category={item.solution_category}",
        ip_address=request.client.host if request.client else "",
    )
    return {"id": item.id, "status": item.status, "message": "IT project request logged."}


@router.get("/doctors")
def list_verified_doctors(
    specialty: Optional[str] = None,
    q: Optional[str] = None,
    db: Session = Depends(get_db),
):
    """List only admin-verified, registered medical practitioners."""
    query = db.query(Doctor).filter(Doctor.verification_status == "APPROVED")
    if specialty:
        query = query.filter(Doctor.specialty == specialty)
    if q:
        like = f"%{q.strip()}%"
        query = query.filter(
            or_(
                Doctor.full_name.ilike(like),
                Doctor.qualification.ilike(like),
                Doctor.languages.ilike(like),
                Doctor.specialty.ilike(like),
            )
        )
    doctors = query.order_by(Doctor.is_featured.desc(), Doctor.full_name.asc()).all()
    return [
        {
            "id": d.id,
            "slug": d.slug,
            "full_name": d.full_name,
            "qualification": d.qualification,
            "specialty": d.specialty,
            "registration_number": d.registration_number,
            "registration_council": d.registration_council,
            "experience_years": d.experience_years,
            "bio": d.bio,
            "languages": d.languages,
            "consultation_mode": d.consultation_mode,
            "verification_status": d.verification_status,
            "is_featured": d.is_featured,
        }
        for d in doctors
    ]


@router.get("/doctors/{slug}")
def get_verified_doctor(slug: str, db: Session = Depends(get_db)):
    """Retrieve a single verified doctor profile by slug."""
    d = (
        db.query(Doctor)
        .filter(Doctor.slug == slug, Doctor.verification_status == "APPROVED")
        .first()
    )
    if not d:
        raise HTTPException(status_code=404, detail="Verified specialist profile not found.")
    return {
        "id": d.id,
        "slug": d.slug,
        "full_name": d.full_name,
        "qualification": d.qualification,
        "specialty": d.specialty,
        "registration_number": d.registration_number,
        "registration_council": d.registration_council,
        "experience_years": d.experience_years,
        "bio": d.bio,
        "languages": d.languages,
        "consultation_mode": d.consultation_mode,
        "verification_status": d.verification_status,
        "is_featured": d.is_featured,
    }


@router.get("/public/testimonials")
def list_verified_testimonials(db: Session = Depends(get_db)):
    """Return only verified testimonials approved by admins."""
    rows = db.query(Testimonial).filter(Testimonial.is_verified.is_(True)).order_by(Testimonial.id.desc()).all()
    return [
        {
            "id": r.id,
            "author_name": r.author_name,
            "role": r.role,
            "organization": r.organization,
            "quote": r.quote,
            "is_verified": r.is_verified,
        }
        for r in rows
    ]


@router.get("/public/projects")
def list_public_projects(db: Session = Depends(get_db)):
    rows = db.query(Project).filter(Project.is_published.is_(True)).order_by(Project.id.desc()).all()
    return [
        {
            "id": p.id,
            "slug": p.slug,
            "title": p.title,
            "client_name": p.client_name,
            "location": p.location,
            "category": p.category,
            "summary": p.summary,
            "is_provisional": p.is_provisional,
        }
        for p in rows
    ]


@router.get("/public/clients")
def list_public_clients(db: Session = Depends(get_db)):
    rows = db.query(Client).filter(Client.is_published.is_(True)).order_by(Client.id.asc()).all()
    return [
        {
            "id": c.id,
            "name": c.name,
            "city": c.city,
            "category": c.category,
            "is_provisional": c.is_provisional,
        }
        for c in rows
    ]


@router.get("/public/blog")
def list_public_blog(db: Session = Depends(get_db)):
    rows = db.query(BlogPost).filter(BlogPost.is_published.is_(True)).order_by(BlogPost.published_at.desc()).all()
    return [
        {
            "id": b.id,
            "slug": b.slug,
            "title": b.title,
            "category": b.category,
            "excerpt": b.excerpt,
            "content": b.content,
            "author_name": b.author_name,
            "published_at": b.published_at.isoformat(),
        }
        for b in rows
    ]
