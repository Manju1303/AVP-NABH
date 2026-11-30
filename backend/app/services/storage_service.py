import os
import re
import uuid
from pathlib import Path
from fastapi import HTTPException, UploadFile, status
import httpx
from app.core.config import get_settings

settings = get_settings()

ALLOWED_EXTENSIONS = {".pdf", ".png", ".jpg", ".jpeg", ".webp"}
ALLOWED_CONTENT_TYPES = {
    "application/pdf",
    "image/png",
    "image/jpeg",
    "image/webp",
}
MAX_FILE_BYTES = 10 * 1024 * 1024  # 10 MB


def _safe_filename(name: str) -> str:
    base = os.path.basename(name or "document")
    cleaned = re.sub(r"[^a-zA-Z0-9._-]", "_", base)
    return cleaned[:120] or "document"


async def save_private_medical_file(file: UploadFile, patient_id: int) -> tuple[str, str, int]:
    """Validate and save a patient medical document to private storage."""
    orig_name = _safe_filename(file.filename or "report.pdf")
    ext = Path(orig_name).suffix.lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Unsupported file type. Allowed formats: PDF, PNG, JPG, WEBP.",
        )
    content_type = (file.content_type or "").lower()
    if content_type and content_type not in ALLOWED_CONTENT_TYPES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid MIME content type for medical document.",
        )

    data = await file.read()
    size = len(data)
    if size == 0:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Uploaded file is empty.")
    if size > MAX_FILE_BYTES:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="File exceeds 10 MB limit.")

    object_key = f"patient_{patient_id}/{uuid.uuid4().hex}_{orig_name}"

    if settings.STORAGE_PROVIDER == "supabase" and settings.SUPABASE_URL and settings.SUPABASE_SERVICE_KEY:
        upload_url = f"{settings.SUPABASE_URL.rstrip('/')}/storage/v1/object/{settings.SUPABASE_MEDICAL_BUCKET}/{object_key}"
        async with httpx.AsyncClient(timeout=20.0) as client:
            resp = await client.post(
                upload_url,
                headers={
                    "Authorization": f"Bearer {settings.SUPABASE_SERVICE_KEY}",
                    "apikey": settings.SUPABASE_SERVICE_KEY,
                    "Content-Type": content_type or "application/octet-stream",
                },
                content=data,
            )
            if resp.status_code not in (200, 201):
                raise HTTPException(status_code=502, detail="Failed to store medical document in private bucket.")
        return object_key, content_type or "application/octet-stream", size

    # Local private directory storage
    root = Path(settings.LOCAL_UPLOAD_DIR).resolve()
    target = (root / object_key).resolve()
    if not str(target).startswith(str(root)):
        raise HTTPException(status_code=400, detail="Invalid storage path.")
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(data)
    return str(object_key), content_type or "application/octet-stream", size


def read_private_medical_file(storage_path: str) -> bytes:
    """Read a stored private medical document bytes."""
    if settings.STORAGE_PROVIDER == "supabase" and settings.SUPABASE_URL and settings.SUPABASE_SERVICE_KEY:
        url = f"{settings.SUPABASE_URL.rstrip('/')}/storage/v1/object/{settings.SUPABASE_MEDICAL_BUCKET}/{storage_path}"
        resp = httpx.get(
            url,
            headers={
                "Authorization": f"Bearer {settings.SUPABASE_SERVICE_KEY}",
                "apikey": settings.SUPABASE_SERVICE_KEY,
            },
            timeout=20.0,
        )
        if resp.status_code != 200:
            raise HTTPException(status_code=404, detail="Document not found in private bucket.")
        return resp.content

    root = Path(settings.LOCAL_UPLOAD_DIR).resolve()
    target = (root / storage_path).resolve()
    if not str(target).startswith(str(root)) or not target.exists():
        raise HTTPException(status_code=404, detail="Medical document not found.")
    return target.read_bytes()
