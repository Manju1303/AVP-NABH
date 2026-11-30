from sqlalchemy.orm import Session
from app.core.config import get_settings
from app.core.security import hash_password
from app.models.core import (
    BlogPost,
    Client,
    Project,
    Role,
    Service,
    SiteSetting,
    User,
)
from app.models.medical import DoctorSpecialty
from app.models.nabh import AssessmentQuestion, AssessmentSection, AssessmentTemplate

settings = get_settings()

ROLES = [
    ("SUPER_ADMIN", "Full platform administration and security audit control"),
    ("BUSINESS_ADMIN", "Manage leads, bookings, hospitals, doctor verification, and content"),
    ("DOCTOR", "Verified specialist portal for assigned second-opinion cases"),
    ("PATIENT", "Patient portal for consent, medical uploads, and second opinions"),
    ("CONTENT_EDITOR", "Manage blog posts, projects, clients, and SEO metadata"),
]

DEFAULT_SITE_SETTINGS = [
    ("business_name", "AVP DigiCare Consulting Services", True),
    ("brand_name", "AVP DigiCare", True),
    ("tagline", "Healthcare Excellence. Technology. Better Patient Care.", True),
    ("primary_phone", "", True),
    ("secondary_phone", "", True),
    ("whatsapp_number", "", True),
    ("contact_email", "avpdigicare@gmail.com", True),
    ("office_address", "Kavindapadi, Bhavani Taluk, Erode District, Tamil Nadu, India", True),
    ("telemedicine_enabled", "false", True),
    ("payments_enabled", "false", True),
    ("phone_verified", "false", True),
]

SPECIALTIES = [
    "General Medicine",
    "Cardiology",
    "Neurology",
    "Orthopaedics",
    "Oncology",
    "Gastroenterology",
    "Nephrology",
    "Dermatology",
    "Paediatrics",
    "Gynaecology",
]

NABH_TEMPLATES = [
    {
        "programme_code": "ENTRY_LEVEL",
        "programme_name": "NABH Entry-Level Hospital Readiness",
        "version": "2026.1",
        "description": "Preliminary self-assessment checklist covering core patient care, medication safety, infection control, and statutory documentation.",
        "sections": [
            {
                "code": "AAC",
                "title": "Access, Assessment & Continuity of Care",
                "description": "Patient registration, triage, initial clinical assessment, and discharge documentation.",
                "questions": [
                    ("AAC-1", "Does the hospital display a defined scope of clinical services and maintain structured OPD/IPD registration?", "Ensure registration counters and signage clearly reflect approved clinical services.", "Scope of Services & Registration SOP", 2),
                    ("AAC-2", "Are emergency triage protocols and initial nursing/physician assessments documented within defined timelines?", "Audit sample emergency and inpatient files for documented assessment timestamps.", "Emergency Triage & Initial Assessment Policy", 2),
                    ("AAC-3", "Do all discharged patients receive a structured discharge summary with medication and follow-up instructions?", "Verify completeness of diagnosis, treatment given, warning signs, and follow-up advice.", "Standardised Discharge Summary Template", 1),
                ],
            },
            {
                "code": "COP_MOM",
                "title": "Care of Patients & Medication Management",
                "description": "Clinical care plans, informed consent, and safe medication storage and administration.",
                "questions": [
                    ("MOM-1", "Are Look-Alike Sound-Alike (LASA) and high-alert medications segregated, labelled, and double-checked?", "Inspect pharmacy, ICU, and ward crash carts for labelling and expiry tracking.", "High-Alert & LASA Drug List SOP", 2),
                    ("COP-1", "Are written informed consents obtained in a language understood by the patient before invasive procedures?", "Check surgical, anaesthesia, and blood transfusion consent completeness.", "Informed Consent Forms & Policy", 2),
                    ("COP-2", "Is resuscitation equipment and emergency crash cart availability checked daily across critical areas?", "Review daily shift check logs for defibrillators and emergency drugs.", "Crash Cart Inspection Log", 1),
                ],
            },
            {
                "code": "HIC",
                "title": "Hospital Infection Control & Biomedical Waste",
                "description": "Hand hygiene, sterilisation, BMW segregation, and needle-stick injury protocols.",
                "questions": [
                    ("HIC-1", "Are colour-coded biomedical waste bins with current PCB authorisation and manifest logs maintained?", "Verify waste segregation at point of generation and storage room compliance.", "BMW Management Policy & TNPCB Authorisation", 2),
                    ("HIC-2", "Does the hospital follow documented CSSD / sterilisation validation and hand-hygiene compliance audits?", "Review autoclave chemical/biological indicator logs and hand hygiene audit sheets.", "Infection Control Manual & Sterilisation Logs", 2),
                ],
            },
            {
                "code": "FMS_HRM",
                "title": "Facility Safety, HR & Statutory Compliance",
                "description": "Fire safety NOC, equipment calibration, staff credentialing, and patient rights.",
                "questions": [
                    ("FMS-1", "Are Fire NOC, AERB (if radiology exists), Lift, and Clinical Establishment statutory licences current?", "Maintain a central compliance tracker with renewal reminders.", "Statutory Licence & Equipment Calibration Register", 2),
                    ("HRM-1", "Are doctor and nursing council registrations verified and maintained in individual HR credential files?", "Verify active medical/nursing council renewals and induction training records.", "Staff Credentialing & Training Register", 2),
                    ("PRE-1", "Are Patient Rights & Responsibilities and grievance redressal channels displayed visibly?", "Place bilingual patient charter signage in OPD, waiting areas, and IPD wards.", "Patient Charter & Grievance Redressal SOP", 1),
                ],
            },
        ],
    },
    {
        "programme_code": "SHCO",
        "programme_name": "NABH Small Healthcare Organisation (SHCO) Readiness",
        "version": "2026.1",
        "description": "Preliminary self-assessment tailored for nursing homes and hospitals up to 50 beds.",
        "sections": [
            {
                "code": "SHCO-CLIN",
                "title": "Clinical Governance & Patient Safety",
                "description": "Core clinical records, consent, and safe medication practices for SHCOs.",
                "questions": [
                    ("SHCO-1", "Are medical records uniformly structured with clinician signatures, dates, and time entries?", "Review active inpatient charts for completeness.", "Medical Record Audit Checklist", 2),
                    ("SHCO-2", "Are medication prescription, dispensing, and administration errors tracked via incident reporting?", "Establish a non-punitive incident reporting register.", "Medication Safety & Incident Reporting SOP", 2),
                ],
            },
            {
                "code": "SHCO-INFRA",
                "title": "Infection Control, Facility Safety & Quality Indicators",
                "description": "Sterilisation, safety signage, and monthly quality tracking.",
                "questions": [
                    ("SHCO-3", "Are emergency exits, fire extinguishers, and mock fire drill records up to date?", "Conduct quarterly staff fire-safety training.", "Fire Safety & Mock Drill Register", 2),
                    ("SHCO-4", "Does leadership review monthly quality indicators (infections, falls, waiting times, feedback)?", "Maintain monthly Quality Committee meeting minutes.", "Quality Indicator Dashboard & Minutes", 2),
                ],
            },
        ],
    },
    {
        "programme_code": "FULL_NABH",
        "programme_name": "Full NABH Hospital Accreditation Readiness",
        "version": "2026.1",
        "description": "Comprehensive preliminary readiness review across clinical quality, CQI, ROM, and IMS chapters.",
        "sections": [
            {
                "code": "CQI_ROM",
                "title": "Continuous Quality Improvement & Responsibilities of Management",
                "description": "Quality committee governance, clinical audits, sentinel event analysis, and strategic planning.",
                "questions": [
                    ("CQI-1", "Does a multidisciplinary Quality Committee monitor clinical & managerial indicators with root-cause analyses?", "Document RCA/CAPA for sentinel and near-miss events.", "CQI Manual & Monthly CAPA Tracker", 2),
                    ("ROM-1", "Are hospital vision, organogram, departmental privileges, and ethical governance policies formally approved?", "Ensure clinician privileging matches qualifications and experience.", "Hospital Organogram & Privileging Policy", 2),
                ],
            },
            {
                "code": "IMS_FMS",
                "title": "Information Management & Facility Safety",
                "description": "Medical record retention, cybersecurity/DPDP confidentiality, and disaster preparedness.",
                "questions": [
                    ("IMS-1", "Are electronic and physical medical records protected with role-based access and defined retention schedules?", "Audit HMS/EMR user permissions and backup integrity.", "Data Confidentiality & Record Retention Policy", 2),
                    ("FMS-2", "Are hospital disaster management drills, medical gas safety, and preventive maintenance logs active?", "Maintain biomedical preventive maintenance calendars for ICU/OT devices.", "Biomedical PM & Disaster Plan", 2),
                ],
            },
        ],
    },
]


def seed_initial_data(db: Session) -> None:
    """Seed required reference data and optional dev sample records idempotently."""
    # 1. Roles
    role_map = {}
    for name, desc in ROLES:
        role = db.query(Role).filter(Role.name == name).first()
        if not role:
            role = Role(name=name, description=desc)
            db.add(role)
            db.flush()
        role_map[name] = role

    # 2. Site Settings
    for key, val, is_public in DEFAULT_SITE_SETTINGS:
        existing = db.query(SiteSetting).filter(SiteSetting.key == key).first()
        if not existing:
            db.add(SiteSetting(key=key, value=val, is_public=is_public))

    # 3. Specialties
    for sp in SPECIALTIES:
        if not db.query(DoctorSpecialty).filter(DoctorSpecialty.name == sp).first():
            db.add(DoctorSpecialty(name=sp, description=f"{sp} specialist second-opinion advisory"))

    # 4. NABH Assessment Templates
    for tpl_data in NABH_TEMPLATES:
        tpl = (
            db.query(AssessmentTemplate)
            .filter(
                AssessmentTemplate.programme_code == tpl_data["programme_code"],
                AssessmentTemplate.version == tpl_data["version"],
            )
            .first()
        )
        if not tpl:
            tpl = AssessmentTemplate(
                programme_code=tpl_data["programme_code"],
                programme_name=tpl_data["programme_name"],
                version=tpl_data["version"],
                description=tpl_data["description"],
                is_active=True,
            )
            db.add(tpl)
            db.flush()
            for s_idx, sec_data in enumerate(tpl_data["sections"], start=1):
                sec = AssessmentSection(
                    template_id=tpl.id,
                    code=sec_data["code"],
                    title=sec_data["title"],
                    description=sec_data["description"],
                    order_index=s_idx,
                )
                db.add(sec)
                db.flush()
                for q_idx, q in enumerate(sec_data["questions"], start=1):
                    db.add(
                        AssessmentQuestion(
                            section_id=sec.id,
                            code=q[0],
                            question_text=q[1],
                            guidance=q[2],
                            required_document=q[3],
                            weight=q[4],
                            order_index=q_idx,
                        )
                    )

    # 5. Services catalogue
    services_seed = [
        ("nabh-accreditation", "NABH Accreditation & Quality Consulting", "01", "NABH Entry-Level, SHCO, and Full readiness consulting."),
        ("hospital-management", "Hospital Management Consulting", "02", "Hospital operations, workflow optimisation, and strategic planning."),
        ("insurance-empanelment", "Insurance & Empanelment Services", "03", "Insurance desk setup, empanelment documentation, and claims guidance."),
        ("healthcare-digital-marketing", "Healthcare Digital Marketing", "04", "Hospital websites, SEO, ethical ads, and patient outreach."),
        ("it-solutions", "IT Solutions & Healthcare Technology", "05", "HMS, Hospital ERP, EMR integration, custom apps, AI automation & cloud."),
        ("second-opinion", "Second Opinion & Specialist Doctor Network", "06", "Verified specialist second-opinion platform with strict clinical safeguards."),
        ("hospital-training-hr", "Hospital Training & HR Solutions", "07", "Staff recruitment assistance, NABH awareness & patient safety training."),
        ("hospital-signage", "Hospital Signage & Infrastructure", "08", "Hospital wayfinding, department identification & safety signage."),
    ]
    for idx, (slug, title, num, summary) in enumerate(services_seed, start=1):
        if not db.query(Service).filter(Service.slug == slug).first():
            db.add(Service(slug=slug, title=title, division_number=num, summary=summary, display_order=idx))

    # 6. Dev/Provisional content & initial admin user (only when SEED_DEMO_DATA=true)
    if settings.SEED_DEMO_DATA:
        if not db.query(User).filter(User.email == settings.ADMIN_SEED_EMAIL).first():
            db.add(
                User(
                    email=settings.ADMIN_SEED_EMAIL,
                    full_name="AVP Platform Administrator",
                    phone="",
                    password_hash=hash_password(settings.ADMIN_SEED_PASSWORD),
                    role_id=role_map["SUPER_ADMIN"].id,
                    is_active=True,
                )
            )

        draft_projects = [
            ("mmc-erode-operational-efficiency", "Operational Efficiency Improvement — Maniyan Medical Centre (MMC)", "Maniyan Medical Centre", "Erode, Tamil Nadu", "Hospital Management", "Provisional legacy engagement reference (subject to client permission)."),
            ("narayan-heart-centre-digital-strategy", "Digital Marketing & Patient Engagement — Narayan Heart Centre & Hospital", "Narayan Heart Centre & Hospital", "Gobichettipalayam, Tamil Nadu", "Healthcare Digital Marketing", "Provisional legacy engagement reference (subject to client permission)."),
            ("kks-hospital-nabh-accreditation-support", "NABH Accreditation Support — KKS Hospital Pvt Ltd.", "KKS Hospital Pvt Ltd.", "Tamil Nadu", "NABH Accreditation", "Provisional legacy engagement reference (subject to client permission)."),
            ("sri-chakra-hospital-workforce-training", "Workforce Optimisation & Staff Training — Sri Chakra Hospital", "Sri Chakra Hospital", "Gobichettipalayam, Tamil Nadu", "Hospital Training & HR", "Provisional legacy engagement reference (subject to client permission)."),
        ]
        for slug, title, client_name, loc, cat, summ in draft_projects:
            if not db.query(Project).filter(Project.slug == slug).first():
                db.add(Project(slug=slug, title=title, client_name=client_name, location=loc, category=cat, summary=summ, is_provisional=True))

        draft_clients = [
            ("Dakshin Trauma Centre & Hospital", "Tamil Nadu"),
            ("Sri Chakra Hospital", "Gobichettipalayam"),
            ("KKS Hospital Pvt Ltd.", "Tamil Nadu"),
            ("Maniyan Medical Centre", "Erode"),
            ("Palanisamy Ortho Centre & Hospital", "Tamil Nadu"),
            ("Raguram Hospital", "Tamil Nadu"),
            ("Ritheesh Hospital", "Tamil Nadu"),
        ]
        for cname, city in draft_clients:
            if not db.query(Client).filter(Client.name == cname).first():
                db.add(Client(name=cname, city=city, is_provisional=True))

        if not db.query(BlogPost).filter(BlogPost.slug == "preparing-your-hospital-for-nabh-entry-level-assessment").first():
            db.add(
                BlogPost(
                    slug="preparing-your-hospital-for-nabh-entry-level-assessment",
                    title="How Hospitals Can Structure a Practical NABH Readiness Roadmap",
                    category="NABH Accreditation",
                    excerpt="A step-by-step framework covering gap assessment, departmental SOPs, quality indicators, and internal mock audits.",
                    content="Preparing for NABH starts with baseline gap assessment, clear departmental SOP ownership, continuous quality indicator tracking, and structured internal mock audits.",
                    author_name="AVP DigiCare Quality Advisory",
                    is_published=True,
                )
            )

    db.commit()
