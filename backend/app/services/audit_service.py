from typing import Optional
from sqlalchemy.orm import Session
from app.models.core import AuditLog


def log_audit(
    db: Session,
    action: str,
    resource_type: str,
    resource_id: str = "",
    details: str = "",
    actor_user_id: Optional[int] = None,
    ip_address: str = "",
) -> None:
    """Persist an immutable audit log entry for security and clinical governance."""
    entry = AuditLog(
        actor_user_id=actor_user_id,
        action=action,
        resource_type=resource_type,
        resource_id=str(resource_id),
        details=details[:1000],
        ip_address=ip_address[:80],
    )
    db.add(entry)
    db.commit()
