import json
from datetime import datetime, timezone
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Response, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import get_optional_user
from app.models.core import Lead, User
from app.models.nabh import (
    Assessment,
    AssessmentAnswer,
    AssessmentQuestion,
    AssessmentReport,
    AssessmentTemplate,
)
from app.models.core import Hospital
from app.schemas.schemas import AssessmentStartRequest, AssessmentSubmitRequest
from app.services.audit_service import log_audit
from app.services.pdf_service import generate_nabh_report_pdf

router = APIRouter(prefix="/nabh", tags=["NABH Readiness Assessment"])

PRELIMINARY_DISCLAIMER = (
    "PRELIMINARY SELF-ASSESSMENT NOTICE: This report reflects self-reported responses "
    "generated through AVP DigiCare's independent readiness tool. It is NOT an official NABH "
    "evaluation, certification, or accreditation decision."
)


def _compute_readiness_band(score: float) -> str:
    if score >= 85.0:
        return "Strong Preliminary Readiness"
    if score >= 60.0:
        return "Moderate Readiness — Focused Gaps Remain"
    if score >= 35.0:
        return "Developing — Structured Documentation Needed"
    return "Early Stage — Baseline Setup Required"


@router.get("/templates")
def list_templates(db: Session = Depends(get_db)):
    """Return active version-controlled NABH self-assessment templates."""
    templates = (
        db.query(AssessmentTemplate)
        .filter(AssessmentTemplate.is_active.is_(True))
        .order_by(AssessmentTemplate.id.asc())
        .all()
    )
    return [
        {
            "id": t.id,
            "programme_code": t.programme_code,
            "programme_name": t.programme_name,
            "version": t.version,
            "description": t.description,
            "sections": [
                {
                    "id": s.id,
                    "code": s.code,
                    "title": s.title,
                    "description": s.description,
                    "order_index": s.order_index,
                    "questions": [
                        {
                            "id": q.id,
                            "code": q.code,
                            "question_text": q.question_text,
                            "guidance": q.guidance,
                            "required_document": q.required_document,
                            "weight": q.weight,
                        }
                        for q in s.questions
                    ],
                }
                for s in t.sections
            ],
        }
        for t in templates
    ]


@router.post("/assessments/start", status_code=status.HTTP_201_CREATED)
def start_assessment(
    payload: AssessmentStartRequest,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user),
):
    """Register or update facility profile and start a new NABH self-assessment."""
    tpl = (
        db.query(AssessmentTemplate)
        .filter(AssessmentTemplate.id == payload.template_id, AssessmentTemplate.is_active.is_(True))
        .first()
    )
    if not tpl:
        raise HTTPException(status_code=404, detail="Selected assessment template not found.")

    hospital = Hospital(
        name=payload.hospital.name.strip(),
        facility_type=payload.hospital.facility_type,
        bed_count=payload.hospital.bed_count,
        city=payload.hospital.city.strip(),
        district=payload.hospital.district.strip(),
        state=payload.hospital.state.strip(),
        contact_person=payload.hospital.contact_person.strip(),
        contact_email=payload.hospital.contact_email.lower(),
        contact_phone=payload.hospital.contact_phone.strip(),
        owner_user_id=current_user.id if current_user else None,
    )
    db.add(hospital)
    db.flush()

    assessment = Assessment(
        hospital_id=hospital.id,
        template_id=tpl.id,
        status="IN_PROGRESS",
        overall_score=0.0,
        readiness_band="In Progress",
    )
    db.add(assessment)
    db.commit()
    db.refresh(assessment)

    log_audit(
        db,
        action="NABH_ASSESSMENT_STARTED",
        resource_type="assessment",
        resource_id=str(assessment.id),
        details=f"hospital={hospital.name} programme={tpl.programme_code}",
        actor_user_id=current_user.id if current_user else None,
    )

    return {
        "assessment_id": assessment.id,
        "hospital_id": hospital.id,
        "programme_name": tpl.programme_name,
        "template_version": tpl.version,
        "status": assessment.status,
    }


@router.post("/assessments/{assessment_id}/submit")
def submit_assessment(
    assessment_id: int,
    payload: AssessmentSubmitRequest,
    db: Session = Depends(get_db),
):
    """Score answers, compute gap analysis, generate report record, and optionally request consultation."""
    assessment = db.query(Assessment).filter(Assessment.id == assessment_id).first()
    if not assessment:
        raise HTTPException(status_code=404, detail="Assessment not found.")

    tpl = assessment.template
    question_lookup: dict[int, AssessmentQuestion] = {}
    for sec in tpl.sections:
        for q in sec.questions:
            question_lookup[q.id] = q

    # Replace any prior draft answers cleanly
    db.query(AssessmentAnswer).filter(AssessmentAnswer.assessment_id == assessment.id).delete()

    answer_map = {}
    for item in payload.answers:
        if item.question_id not in question_lookup:
            continue
        ans = AssessmentAnswer(
            assessment_id=assessment.id,
            question_id=item.question_id,
            compliance_status=item.compliance_status,
            notes=item.notes.strip(),
            document_available=item.document_available,
        )
        db.add(ans)
        answer_map[item.question_id] = item

    total_weight = 0.0
    earned_weight = 0.0
    missing_docs: list[str] = []
    recommendations: list[str] = []
    section_summaries = []
    gap_count = 0

    for sec in tpl.sections:
        sec_total = 0.0
        sec_earned = 0.0
        compliant_cnt = 0
        partial_cnt = 0
        gaps_cnt = 0

        for q in sec.questions:
            ans = answer_map.get(q.id)
            status_val = ans.compliance_status if ans else "NON_COMPLIANT"
            doc_ok = ans.document_available if ans else False

            if status_val == "NA":
                continue

            sec_total += q.weight
            total_weight += q.weight

            if status_val == "COMPLIANT":
                sec_earned += q.weight
                earned_weight += q.weight
                compliant_cnt += 1
            elif status_val == "PARTIAL":
                sec_earned += q.weight * 0.5
                earned_weight += q.weight * 0.5
                partial_cnt += 1
                gap_count += 1
                recommendations.append(f"[{q.code}] Strengthen partial implementation: {q.guidance}")
            else:
                gaps_cnt += 1
                gap_count += 1
                recommendations.append(f"[{q.code}] Address compliance gap: {q.guidance}")

            if not doc_ok and q.required_document and status_val != "COMPLIANT":
                missing_docs.append(f"[{q.code}] {q.required_document}")

        sec_pct = round((sec_earned / sec_total) * 100.0, 1) if sec_total > 0 else 100.0
        section_summaries.append({
            "code": sec.code,
            "title": sec.title,
            "score_pct": sec_pct,
            "compliant": compliant_cnt,
            "partial": partial_cnt,
            "gaps": gaps_cnt,
        })

    overall_score = round((earned_weight / total_weight) * 100.0, 1) if total_weight > 0 else 0.0
    band = _compute_readiness_band(overall_score)

    assessment.status = "SUBMITTED"
    assessment.overall_score = overall_score
    assessment.readiness_band = band
    assessment.consultation_requested = payload.request_consultation
    assessment.submitted_at = datetime.now(timezone.utc)

    summary_payload = {"sections": section_summaries, "template_version": tpl.version}
    report = AssessmentReport(
        assessment_id=assessment.id,
        summary_json=json.dumps(summary_payload),
        gap_count=gap_count,
        missing_documents_json=json.dumps(missing_docs),
        recommendations_json=json.dumps(recommendations),
        disclaimer_text=PRELIMINARY_DISCLAIMER,
    )
    db.add(report)

    if payload.request_consultation:
        hosp = assessment.hospital
        db.add(
            Lead(
                contact_person=hosp.contact_person,
                hospital_name=hosp.name,
                phone=hosp.contact_phone,
                email=hosp.contact_email,
                location=hosp.city,
                required_service=f"NABH Readiness Follow-up ({tpl.programme_name})",
                message=f"Preliminary Self-Assessment #{assessment.id} score: {overall_score}% ({band}). Gaps flagged: {gap_count}.",
                consent_accepted=True,
                source_page="/nabh-readiness-assessment",
                status="NEW",
            )
        )

    db.commit()
    db.refresh(report)

    log_audit(
        db,
        action="NABH_ASSESSMENT_SUBMITTED",
        resource_type="assessment",
        resource_id=str(assessment.id),
        details=f"score={overall_score}% gaps={gap_count}",
    )

    return _format_assessment_detail(assessment, report)


def _format_assessment_detail(assessment: Assessment, report: Optional[AssessmentReport]) -> dict:
    hosp = assessment.hospital
    tpl = assessment.template
    summary = json.loads(report.summary_json) if report else {"sections": []}
    missing_docs = json.loads(report.missing_documents_json) if report else []
    recommendations = json.loads(report.recommendations_json) if report else []

    return {
        "assessment_id": assessment.id,
        "hospital": {
            "id": hosp.id,
            "name": hosp.name,
            "facility_type": hosp.facility_type,
            "bed_count": hosp.bed_count,
            "city": hosp.city,
        },
        "programme_name": tpl.programme_name,
        "template_version": tpl.version,
        "status": assessment.status,
        "overall_score": assessment.overall_score,
        "readiness_band": assessment.readiness_band,
        "gap_count": report.gap_count if report else 0,
        "sections": summary.get("sections", []),
        "missing_documents": missing_docs,
        "recommendations": recommendations,
        "disclaimer": report.disclaimer_text if report else PRELIMINARY_DISCLAIMER,
        "consultation_requested": assessment.consultation_requested,
        "submitted_at": assessment.submitted_at.isoformat() if assessment.submitted_at else None,
    }


@router.get("/assessments/{assessment_id}")
def get_assessment_report(assessment_id: int, db: Session = Depends(get_db)):
    """Fetch a stored preliminary NABH self-assessment report."""
    assessment = db.query(Assessment).filter(Assessment.id == assessment_id).first()
    if not assessment:
        raise HTTPException(status_code=404, detail="Assessment not found.")
    report = (
        db.query(AssessmentReport)
        .filter(AssessmentReport.assessment_id == assessment.id)
        .order_by(AssessmentReport.id.desc())
        .first()
    )
    return _format_assessment_detail(assessment, report)


@router.get("/assessments/{assessment_id}/pdf")
def download_assessment_pdf(assessment_id: int, db: Session = Depends(get_db)):
    """Generate and stream the preliminary NABH readiness PDF report."""
    assessment = db.query(Assessment).filter(Assessment.id == assessment_id).first()
    if not assessment:
        raise HTTPException(status_code=404, detail="Assessment not found.")
    report = (
        db.query(AssessmentReport)
        .filter(AssessmentReport.assessment_id == assessment.id)
        .order_by(AssessmentReport.id.desc())
        .first()
    )
    if not report:
        raise HTTPException(status_code=400, detail="Submit the assessment before downloading a PDF report.")

    pdf_bytes = generate_nabh_report_pdf(
        hospital_name=assessment.hospital.name,
        city=assessment.hospital.city,
        programme_name=assessment.template.programme_name,
        overall_score=assessment.overall_score,
        readiness_band=assessment.readiness_band,
        summary=json.loads(report.summary_json),
        missing_docs=json.loads(report.missing_documents_json),
        recommendations=json.loads(report.recommendations_json),
        disclaimer_text=report.disclaimer_text,
    )
    return Response(
        content=pdf_bytes,
        media_type="application/pdf",
        headers={
            "Content-Disposition": f'attachment; filename="avp-digicare-nabh-preliminary-report-{assessment.id}.pdf"'
        },
    )


@router.get("/hospitals/{hospital_id}/history")
def get_hospital_assessment_history(hospital_id: int, db: Session = Depends(get_db)):
    rows = (
        db.query(Assessment)
        .filter(Assessment.hospital_id == hospital_id)
        .order_by(Assessment.created_at.desc())
        .all()
    )
    return [
        {
            "assessment_id": a.id,
            "programme_name": a.template.programme_name,
            "status": a.status,
            "overall_score": a.overall_score,
            "readiness_band": a.readiness_band,
            "created_at": a.created_at.isoformat(),
        }
        for a in rows
    ]
