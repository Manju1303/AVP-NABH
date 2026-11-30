import httpx
from sqlalchemy.orm import Session
from app.core.config import get_settings
from app.models.core import Notification

settings = get_settings()


def send_and_log_email(
    db: Session,
    recipient: str,
    subject: str,
    body_text: str,
) -> Notification:
    """Dispatch email via Resend when configured, and always persist a notification log."""
    status = "LOGGED_DEV"
    if settings.RESEND_API_KEY:
        try:
            resp = httpx.post(
                "https://api.resend.com/emails",
                headers={
                    "Authorization": f"Bearer {settings.RESEND_API_KEY}",
                    "Content-Type": "application/json",
                },
                json={
                    "from": settings.EMAIL_FROM,
                    "to": [recipient],
                    "subject": subject,
                    "text": body_text,
                },
                timeout=10.0,
            )
            status = "SENT" if resp.status_code in (200, 201) else f"FAILED_{resp.status_code}"
        except Exception:
            status = "FAILED_NETWORK"

    record = Notification(
        recipient=recipient,
        channel="email",
        subject=subject,
        body=body_text,
        status=status,
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return record
