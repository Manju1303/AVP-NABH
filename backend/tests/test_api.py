import os
import tempfile
import uuid
from fastapi.testclient import TestClient

_test_db = os.path.join(tempfile.gettempdir(), f"avp_digicare_public_{uuid.uuid4().hex}.db")
os.environ["DATABASE_URL"] = f"sqlite:///{_test_db}"

from app.core.config import get_settings
get_settings.cache_clear()

from app.main import app  # noqa: E402


def test_health_and_public_settings():
    with TestClient(app) as client:
        res = client.get("/health")
        assert res.status_code == 200
        assert res.json()["status"] == "ok"

        cfg = client.get("/api/v1/settings/public")
        assert cfg.status_code == 200
        data = cfg.json()
        assert data["brand_name"] == "AVP DigiCare"
        assert data["primary_phone"] == ""
        assert data["contact_email"] == "avpdigicare@gmail.com"


def test_lead_submission_and_consent_validation():
    with TestClient(app) as client:
        bad = client.post(
            "/api/v1/leads",
            json={
                "full_name": "Dr. Test",
                "organisation_name": "Test Hospital",
                "phone": "9000000001",
                "email": "lead@example.com",
                "city": "Erode",
                "required_service": "Hospital Empanelment & Insurance Consulting",
                "message": "Need TPA empanelment support",
                "consent_accepted": False,
            },
        )
        assert bad.status_code == 400

        ok = client.post(
            "/api/v1/leads",
            json={
                "full_name": "Dr. Anand",
                "organisation_name": "Care Hospital",
                "phone": "9000000001",
                "email": "anand@example.com",
                "city": "Chennai",
                "required_service": "Hospital Accreditation & Quality Consulting",
                "message": "NABH Entry-Level gap assessment enquiry",
                "consent_accepted": True,
            },
        )
        assert ok.status_code == 201
        assert "id" in ok.json()
