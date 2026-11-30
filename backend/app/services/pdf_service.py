import io
import json
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle


def generate_nabh_report_pdf(
    hospital_name: str,
    city: str,
    programme_name: str,
    overall_score: float,
    readiness_band: str,
    summary: dict,
    missing_docs: list,
    recommendations: list,
    disclaimer_text: str,
) -> bytes:
    """Generate a preliminary NABH readiness self-assessment PDF report."""
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=A4, leftMargin=40, rightMargin=40, topMargin=40, bottomMargin=40)
    styles = getSampleStyleSheet()

    title_style = ParagraphStyle(
        "AvpTitle",
        parent=styles["Heading1"],
        fontSize=17,
        textColor=colors.HexColor("#102B46"),
        spaceAfter=6,
    )
    sub_style = ParagraphStyle(
        "AvpSub",
        parent=styles["Normal"],
        fontSize=10,
        textColor=colors.HexColor("#168C9A"),
        spaceAfter=12,
    )
    h2_style = ParagraphStyle(
        "AvpH2",
        parent=styles["Heading2"],
        fontSize=12,
        textColor=colors.HexColor("#102B46"),
        spaceBefore=12,
        spaceAfter=6,
    )
    body_style = ParagraphStyle("AvpBody", parent=styles["Normal"], fontSize=9.5, leading=13)
    warn_style = ParagraphStyle(
        "AvpWarn",
        parent=styles["Normal"],
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor("#78350F"),
        backColor=colors.HexColor("#FEF3C7"),
        borderPadding=8,
    )

    story = [
        Paragraph("AVP DigiCare Consulting Services", sub_style),
        Paragraph("Preliminary NABH Readiness Self-Assessment Report", title_style),
        Paragraph(
            f"<b>Facility:</b> {hospital_name} ({city}) &nbsp;|&nbsp; "
            f"<b>Programme:</b> {programme_name} &nbsp;|&nbsp; "
            f"<b>Preliminary Score:</b> {overall_score:.1f}% ({readiness_band})",
            body_style,
        ),
        Spacer(1, 10),
        Paragraph(f"<b>IMPORTANT NOTICE:</b> {disclaimer_text}", warn_style),
        Spacer(1, 12),
        Paragraph("Section Breakdown", h2_style),
    ]

    rows = [["Section", "Score %", "Compliant", "Partial", "Gaps"]]
    for sec in summary.get("sections", []):
        rows.append([
            sec.get("title", ""),
            f"{sec.get('score_pct', 0):.1f}%",
            str(sec.get("compliant", 0)),
            str(sec.get("partial", 0)),
            str(sec.get("gaps", 0)),
        ])

    table = Table(rows, colWidths=[220, 70, 70, 70, 70])
    table.setStyle(
        TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#102B46")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("FONTSIZE", (0, 0), (-1, -1), 8.5),
            ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#CBD5E1")),
            ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#F3F7FA")]),
            ("PADDING", (0, 0), (-1, -1), 6),
        ])
    )
    story.append(table)

    story.append(Paragraph("Missing Documentation Indicators", h2_style))
    if missing_docs:
        for d in missing_docs[:25]:
            story.append(Paragraph(f"• {d}", body_style))
    else:
        story.append(Paragraph("No missing documents flagged in this self-assessment.", body_style))

    story.append(Paragraph("Priority Improvement Recommendations", h2_style))
    if recommendations:
        for r in recommendations[:25]:
            story.append(Paragraph(f"• {r}", body_style))
    else:
        story.append(Paragraph("Continue periodic internal audits and quality indicator reviews.", body_style))

    doc.build(story)
    return buffer.getvalue()
