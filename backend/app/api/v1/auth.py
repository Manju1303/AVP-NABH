from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.rate_limit import limiter
from app.core.security import (
    create_access_token,
    get_current_user,
    hash_password,
    verify_password,
)
from app.models.core import Role, User
from app.models.medical import Patient
from app.schemas.schemas import AuthResponse, LoginRequest, RegisterRequest, UserResponse
from app.services.audit_service import log_audit

router = APIRouter(prefix="/auth", tags=["Authentication"])


def _to_user_resp(user: User) -> UserResponse:
    return UserResponse(
        id=user.id,
        email=user.email,
        full_name=user.full_name,
        phone=user.phone,
        role=user.role.name if user.role else "PATIENT",
        is_active=user.is_active,
    )


@router.post("/register", response_model=AuthResponse, status_code=status.HTTP_201_CREATED)
@limiter.limit("10/minute")
def register(payload: RegisterRequest, request: Request, db: Session = Depends(get_db)):
    """Register a new Patient or Doctor account with Argon2 password hashing."""
    existing = db.query(User).filter(User.email == payload.email.lower()).first()
    if existing:
        raise HTTPException(status_code=400, detail="An account with this email already exists")

    role = db.query(Role).filter(Role.name == payload.account_type).first()
    if not role:
        raise HTTPException(status_code=500, detail="System roles are not initialised")

    user = User(
        email=payload.email.lower(),
        full_name=payload.full_name.strip(),
        phone=(payload.phone or "").strip(),
        password_hash=hash_password(payload.password),
        role_id=role.id,
        is_active=True,
    )
    db.add(user)
    db.flush()

    if payload.account_type == "PATIENT":
        db.add(Patient(user_id=user.id))

    db.commit()
    db.refresh(user)

    log_audit(
        db,
        action="USER_REGISTER",
        resource_type="user",
        resource_id=str(user.id),
        details=f"Registered role={payload.account_type}",
        actor_user_id=user.id,
        ip_address=request.client.host if request.client else "",
    )

    token = create_access_token(user.id, role.name, user.email)
    return AuthResponse(access_token=token, user=_to_user_resp(user))


@router.post("/login", response_model=AuthResponse)
@limiter.limit("15/minute")
def login(payload: LoginRequest, request: Request, db: Session = Depends(get_db)):
    """Authenticate an existing user and return a signed JWT."""
    user = db.query(User).filter(User.email == payload.email.lower()).first()
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid email or password")
    if not user.is_active:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Account is deactivated")

    role_name = user.role.name if user.role else "PATIENT"
    log_audit(
        db,
        action="USER_LOGIN",
        resource_type="user",
        resource_id=str(user.id),
        details=f"role={role_name}",
        actor_user_id=user.id,
        ip_address=request.client.host if request.client else "",
    )
    token = create_access_token(user.id, role_name, user.email)
    return AuthResponse(access_token=token, user=_to_user_resp(user))


@router.get("/me", response_model=UserResponse)
def get_me(current_user: User = Depends(get_current_user)):
    """Return the authenticated user's profile."""
    return _to_user_resp(current_user)
