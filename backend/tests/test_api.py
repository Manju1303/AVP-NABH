import io
import os
import tempfile
import uuid
from fastapi.testclient import TestClient

_test_db = os.path.join(tempfile.gettempdir(), f"avp_digicare_test_{uuid.uuid4().hex}.db")
os.environ["DATABASE_URL"] = f"sqlite:///{_test_db}"
os.environ["SEED_DEMO_DATA"] = "true"
os.environ["LOCAL_UPLOAD_DIR"] = tempfile.mkdtemp(prefix="avp_uploads_")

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
        assert data["primary_phone"] == ""  # Never hardcoded unverified phone


def test_lead_booking_and_it_request_workflows():
    with TestClient(app) as client:
        # Consent must be accepted
        bad_lead = client.post(
            "/api/v1/leads",
            json={
                "contact_person": "Dr. Test",
                "hospital_name": "Test Hospital",
                "phone": "9000000001",
                "email": "lead@example.com",
                "location": "Erode",
                "required_service": "NABH Accreditation",
                "message": "Need gap analysis",
                "consent_accepted": False,
            },
        )
        assert bad_lead.status_code == 400

        lead_res = client.post(
            "/api/v1/leads",
            json={
                "contact_person": "Dr. Anand",
                "hospital_name": "Care Clinic",
                "phone": "9000000001",
                "email": "anand@example.com",
                "location": "Chennai",
                "required_service": "NABH Accreditation",
                "message": "Entry-level assessment",
                "consent_accepted": True,
            },
        )
        assert lead_res.status_code == 201
        assert lead_res.json()["status"] == "NEW"

        booking_res = client.post(
            "/api/v1/bookings",
            json={
                "contact_person": "Ms. Priya",
                "hospital_name": "City Medical",
                "phone": "9000000002",
                "email": "priya@example.com",
                "location": "Coimbatore",
                "service_name": "Hospital Management Consulting",
                "preferred_date": "2026-12-10",
                "preferred_time": "10:00 AM",
                "notes": "OPD workflow review",
                "consent_accepted": True,
            },
        )
        assert booking_res.status_code == 201
        assert booking_res.json()["status"] == "NEW"

        it_res = client.post(
            "/api/v1/it-requests",
            json={
                "contact_name": "Mr. Karthik",
                "organization_name": "Erode Ortho Centre",
                "email": "it@example.com",
                "phone": "9000000003",
                "solution_category": "Hospital Management System (HMS)",
                "hospital_beds": 45,
                "target_timeline": "1–3 Months",
                "requirements": "Need OPD, IPD, billing and EMR modules",
                "consent_accepted": True,
            },
        )
        assert it_res.status_code == 201


def test_nabh_assessment_and_pdf_generation():
    with TestClient(app) as client:
        tpl_res = client.get("/api/v1/nabh/templates")
        assert tpl_res.status_code == 200
        templates = tpl_res.json()
        assert len(templates) >= 3
        tpl = templates[0]

        start_res = client.post(
            "/api/v1/nabh/assessments/start",
            json={
                "template_id": tpl["id"],
                "hospital": {
                    "name": "Apex Nursing Home",
                    "facility_type": "Nursing Home",
                    "bed_count": 35,
                    "city": "Erode",
                    "district": "Erode",
                    "state": "Tamil Nadu",
                    "contact_person": "Dr. Meena",
                    "contact_email": "meena@example.com",
                    "contact_phone": "9000000004",
                },
            },
        )
        assert start_res.status_code == 201
        aid = start_res.json()["assessment_id"]

        answers = []
        for idx, sec in enumerate(tpl["sections"]):
            for q in sec["questions"]:
                answers.append({
                    "question_id": q["id"],
                    "compliance_status": "COMPLIANT" if idx == 0 else "NON_COMPLIANT",
                    "notes": "Checked",
                    "document_available": idx == 0,
                })

        sub_res = client.post(
            f"/api/v1/nabh/assessments/{aid}/submit",
            json={"answers": answers, "request_consultation": True},
        )
        assert sub_res.status_code == 200
        report = sub_res.json()
        assert report["status"] == "SUBMITTED"
        assert report["gap_count"] > 0
        assert "NOT an official NABH" in report["disclaimer"]

        pdf_res = client.get(f"/api/v1/nabh/assessments/{aid}/pdf")
        assert pdf_res.status_code == 200
        assert pdf_res.headers["content-type"] == "application/pdf"
        assert pdf_res.content[:4] == b"%PDF"


def test_second_opinion_rbac_doctor_verification_and_document_security():
    with TestClient(app) as client:
        # 1. Register Doctor & Patient
        doc_reg = client.post(
            "/api/v1/auth/register",
            json={
                "email": "doctor1@example.com",
                "full_name": "Dr. Aravind Kumar",
                "phone": "9000000010",
                "password": "StrongPassword@1",
                "account_type": "DOCTOR",
            },
        )
        assert doc_reg.status_code == 201
        doc_token = doc_reg.json()["access_token"]

        pat_reg = client.post(
            "/api/v1/auth/register",
            json={
                "email": "patient1@example.com",
                "full_name": "Ramesh S",
                "phone": "9000000011",
                "password": "StrongPassword@2",
                "account_type": "PATIENT",
            },
        )
        assert pat_reg.status_code == 201
        pat_token = pat_reg.json()["access_token"]

        # 2. Doctor submits credentials -> still PENDING, NOT listed publicly
        onboard = client.post(
            "/api/v1/medical/doctor/onboard",
            headers={"Authorization": f"Bearer {doc_token}"},
            json={
                "full_name": "Dr. Aravind Kumar",
                "qualification": "MBBS, MD (General Medicine)",
                "specialty": "General Medicine",
                "registration_number": "TNMC-998877",
                "registration_council": "Tamil Nadu Medical Council",
                "experience_years": 12,
                "bio": "Consultant physician in internal medicine.",
                "languages": "English, Tamil",
                "consultation_mode": "Written Second Opinion",
                "credential_reference": "TNMC Certificate #998877",
            },
        )
        assert onboard.status_code == 201
        doc_id = onboard.json()["id"]
        assert onboard.json()["verification_status"] == "PENDING"

        public_docs = client.get("/api/v1/doctors").json()
        assert all(d["id"] != doc_id for d in public_docs)

        # 3. Admin logs in and verifies doctor
        admin_login = client.post(
            "/api/v1/auth/login",
            json={"email": "admin@avpdigicare.com", "password": "Admin@AVP2026!"},
        )
        assert admin_login.status_code == 200
        admin_token = admin_login.json()["access_token"]

        verify_res = client.patch(
            f"/api/v1/admin/doctors/{doc_id}/verify",
            headers={"Authorization": f"Bearer {admin_token}"},
            json={"verification_status": "APPROVED", "is_featured": True},
        )
        assert verify_res.status_code == 200

        # Now doctor appears in public directory
        public_docs_after = client.get("/api/v1/doctors").json()
        assert any(d["id"] == doc_id for d in public_docs_after)

        # 4. Patient creates consultation & uploads private report
        cons_res = client.post(
            "/api/v1/medical/patient/consultations",
            headers={"Authorization": f"Bearer {pat_token}"},
            json={
                "doctor_id": doc_id,
                "specialty": "General Medicine",
                "preferred_date": "2026-12-12",
                "chief_complaint": "Persistent fever and elevated inflammatory markers.",
                "clinical_questions": "Should further autoimmune tests be performed?",
                "consultation_type": "WRITTEN_SECOND_OPINION",
                "consent_accepted": True,
            },
        )
        assert cons_res.status_code == 201
        cons_id = cons_res.json()["id"]

        upload_res = client.post(
            "/api/v1/medical/patient/documents",
            headers={"Authorization": f"Bearer {pat_token}"},
            data={"consultation_id": str(cons_id)},
            files={"file": ("lab_report.pdf", io.BytesIO(b"%PDF-1.4 sample report"), "application/pdf")},
        )
        assert upload_res.status_code == 201
        doc_file_id = upload_res.json()["id"]

        # Unauthenticated access must fail
        unauth_dl = client.get(f"/api/v1/medical/documents/{doc_file_id}/download")
        assert unauth_dl.status_code == 401

        # Assigned doctor can view case, download report, and issue opinion
        doc_cases = client.get(
            "/api/v1/medical/doctor/consultations",
            headers={"Authorization": f"Bearer {doc_token}"},
        ).json()
        assert len(doc_cases) == 1
        assert doc_cases[0]["chief_complaint"] == "Persistent fever and elevated inflammatory markers."

        doc_dl = client.get(
            f"/api/v1/medical/documents/{doc_file_id}/download",
            headers={"Authorization": f"Bearer {doc_token}"},
        )
        assert doc_dl.status_code == 200

        opinion_res = client.post(
            f"/api/v1/medical/doctor/consultations/{cons_id}/opinion",
            headers={"Authorization": f"Bearer {doc_token}"},
            json={
                "opinion_summary": "Recommend targeted blood culture and rheumatology panel review with primary physician.",
                "recommendations": "Repeat CBC and ESR in 1 week.",
            },
        )
        assert opinion_res.status_code == 201
        assert opinion_res.json()["status"] == "OPINION_ISSUED"

        # 5. Admin updates configurable phone & checks audit logs
        upd_settings = client.put(
            "/api/v1/admin/settings",
            headers={"Authorization": f"Bearer {admin_token}"},
            json={"settings": {"primary_phone": "+91 00000 00000", "phone_verified": "true"}},
        )
        assert upd_settings.status_code == 200

        audits = client.get(
            "/api/v1/admin/audit-logs",
            headers={"Authorization": f"Bearer {admin_token}"},
        )
        assert audits.status_code == 200
        assert len(audits.json()) > 0
