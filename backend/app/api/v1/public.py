from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.database import get_db
from app.core.rate_limit import limiter
from app.models.core import Lead
from app.schemas.schemas import LeadCreate, PublicSettingsResponse
from app.services.audit_service import log_audit
from app.services.email_service import send_and_log_email

router = APIRouter(tags=["Public"])


@router.get("/settings/public", response_model=PublicSettingsResponse)
def get_public_settings():
    """Return environment-configured business contact details."""
    settings = get_settings()
    return PublicSettingsResponse(
        business_name="AVP DigiCare Consulting Services",
        brand_name="AVP DigiCare",
        tagline="Your Complete Partner in Healthcare Excellence.",
        primary_phone=settings.BUSINESS_PHONE,
        whatsapp_number=settings.WHATSAPP_NUMBER,
        contact_email=settings.BUSINESS_EMAIL,
        office_address=settings.OFFICE_ADDRESS,
    )


@router.post("/leads", status_code=status.HTTP_201_CREATED)
@limiter.limit("20/minute")
def create_lead(payload: LeadCreate, request: Request, db: Session = Depends(get_db)):
    """Store a consent-backed corporate consulting or second-opinion enquiry."""
    if not payload.consent_accepted:
        raise HTTPException(
            status_code=400,
            detail="Privacy consent is required before submitting an enquiry.",
        )

    lead = Lead(
        full_name=payload.full_name.strip(),
        organisation_name=payload.organisation_name.strip(),
        phone=payload.phone.strip(),
        email=payload.email.lower(),
        city=payload.city.strip(),
        required_service=payload.required_service.strip(),
        message=payload.message.strip(),
        consent_accepted=True,
        source_page=payload.source_page,
    )
    db.add(lead)
    db.commit()
    db.refresh(lead)

    settings = get_settings()
    send_and_log_email(
        db,
        recipient=settings.BUSINESS_EMAIL,
        subject=f"New AVP DigiCare Enquiry: {lead.required_service}",
        body_text=(
            f"Name: {lead.full_name}\n"
            f"Organisation: {lead.organisation_name}\n"
            f"City: {lead.city}\n"
            f"Email: {lead.email} | Mobile: {lead.phone}\n"
            f"Service: {lead.required_service}\n"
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
    return {"id": lead.id, "message": "Enquiry recorded successfully."}
