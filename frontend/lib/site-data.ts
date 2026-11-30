import { BlogPostItem, DivisionItem, ProjectItem, PublicSettings } from "@/types";

export const DEFAULT_PUBLIC_SETTINGS: PublicSettings = {
  business_name: "AVP DigiCare Consulting Services",
  brand_name: "AVP DigiCare",
  tagline: "Healthcare Excellence. Technology. Better Patient Care.",
  primary_phone: "",
  secondary_phone: "",
  whatsapp_number: "",
  contact_email: "avpdigicare@gmail.com",
  office_address: "Kavindapadi, Bhavani Taluk, Erode District, Tamil Nadu, India",
  telemedicine_enabled: false,
  payments_enabled: false,
  phone_verified: false,
};

export const LEADERSHIP_TEAM = [
  {
    name: "Dr. X. Pooranachandran",
    role: "Managing Director",
    experienceSummary:
      "Nearly 14 years of experience across hospital administration, business development, insurance management, and clinical service delivery.",
    highlights: [
      "Served as NABH Coordinator assessing hospital compliance against applicable NABH standards for initial accreditation and renewal readiness.",
      "Leads healthcare strategy, hospital operations alignment, and digital transformation initiatives for clinics and multi-speciality hospitals.",
    ],
    linkedinUrl: "https://in.linkedin.com/in/pooranachandran-ms",
  },
  {
    name: "Dr. Pushpalatha",
    role: "Managing Partner",
    experienceSummary:
      "15 years of dedicated experience as a Hospital Quality & NABH Head specializing in healthcare accreditation, regulatory compliance, and quality management.",
    highlights: [
      "Proven experience implementing NABH standards, patient safety protocols, internal audits, SOP documentation, and staff training programmes.",
      "Guides hospital leadership teams through continuous quality improvement and assessment preparedness.",
    ],
    linkedinUrl: "",
  },
];

export const EIGHT_DIVISIONS: DivisionItem[] = [
  {
    slug: "nabh-accreditation",
    number: "01",
    title: "NABH Accreditation & Quality Consulting",
    shortTitle: "NABH Accreditation",
    href: "/nabh-accreditation",
    summary:
      "Structured advisory for Entry-Level, Pre-Entry, SHCO, and Full NABH programmes—covering gap assessment, SOP documentation, internal audits, and staff readiness.",
    icon: "ShieldCheck",
    highlights: [
      "Full NABH, Entry-Level (Pre-NABH), SHCO (under 50 beds) & Clinic programme guidance",
      "Baseline gap analysis against current applicable NABH & QCI standards",
      "Quality manual, departmental SOPs, policies, forms, registers & quality indicators",
      "Committees, credentialing setup, staff training, mock audits & NC closure support",
    ],
    deliverables: [
      "Programme Selection & Baseline Gap Analysis Report",
      "Customized Quality Manual, Policy Manuals & Departmental SOPs",
      "Quality Indicator Tracking, Committees & Credentialing Files",
      "Staff Training, Mock Assessment & Non-Conformity Closure Support",
    ],
    disclaimer:
      "AVP DigiCare Consulting Services provides independent quality and accreditation preparedness advisory based on current applicable NABH standards. We are not affiliated with NABH and do not guarantee accreditation outcomes.",
  },
  {
    slug: "hospital-management",
    number: "02",
    title: "Hospital Management Consulting",
    shortTitle: "Hospital Management",
    href: "/hospital-management",
    summary:
      "End-to-end hospital operational management, strategic planning, department workflow optimisation, and performance analytics for sustainable clinical delivery.",
    icon: "Building2",
    highlights: [
      "Hospital operational management & strategic growth planning",
      "OPD, IPD, OT, ICU, and diagnostic department workflow optimisation",
      "HR and workforce capacity planning",
      "Continuous process improvement & hospital performance analysis",
    ],
    deliverables: [
      "Operational Diagnostic & Bottleneck Review",
      "Departmental SLA & Patient Flow Redesign",
      "Executive KPI & Bed-Utilisation Reporting Framework",
    ],
  },
  {
    slug: "insurance-empanelment",
    number: "03",
    title: "Insurance & Empanelment Services",
    shortTitle: "Insurance & Empanelment",
    href: "/insurance-empanelment",
    summary:
      "Hospital insurance desk setup, TPA and insurer empanelment documentation assistance, claims coordination guidance, and authorised insurance consultation.",
    icon: "FileCheck2",
    highlights: [
      "ROHINI Registration & GIPSA PPN / GIC panel empanelment documentation",
      "TPA empanelment (Medi Assist, FHPL, MD India, Paramount, Vipul Medcorp & more)",
      "Private & PSU insurer empanelment (Star, HDFC Ergo, ICICI Lombard, New India, etc.)",
      "Government scheme empanelment (AB PM-JAY, CMCHIS, CGHS, ECHS, ESIC, DGHS) & claims desk SOPs",
    ],
    deliverables: [
      "ROHINI & Insurer / TPA Empanelment Dossier",
      "Hospital Insurance Desk & Pre-Authorisation SOPs",
      "Government Scheme Inspection & Compliance Checklist",
      "Claims Audit, Tariff Review & Renewal Support Framework",
    ],
  },
  {
    slug: "healthcare-digital-marketing",
    number: "04",
    title: "Healthcare Digital Marketing",
    shortTitle: "Healthcare Digital Marketing",
    href: "/healthcare-digital-marketing",
    summary:
      "Ethical healthcare website development, medical SEO, Google Ads, hospital branding, and patient education campaigns built for trust and visibility.",
    icon: "Megaphone",
    highlights: [
      "Accessible, patient-first hospital & clinic website development",
      "Local and specialty search engine optimisation (SEO)",
      "Ethical Google Ads, social media management & hospital branding",
      "Patient engagement campaigns & marketing performance analytics",
    ],
    deliverables: [
      "Healthcare Brand & Website Architecture",
      "Local Search & Google Business Profile Optimisation",
      "Monthly Patient Outreach & Analytics Reports",
    ],
  },
  {
    slug: "it-solutions",
    number: "05",
    title: "IT Solutions & Healthcare Technology",
    shortTitle: "IT Solutions",
    href: "/it-solutions",
    summary:
      "Hospital Management Systems (HMS), ERP, EMR/EHR integrations, custom web/mobile apps, AI workflow automation, analytics dashboards, and cloud infrastructure.",
    icon: "Cpu",
    highlights: [
      "Hospital Management Systems (HMS), Hospital ERP & billing software",
      "EMR/EHR integrations, appointment systems & telemedicine integration",
      "Custom web & mobile app development, AI chatbots & workflow automation",
      "Clinical data analytics dashboards, cloud infrastructure & IT support",
    ],
    deliverables: [
      "HMS / ERP Architecture & Implementation Support",
      "Custom Patient / Operations Web & Mobile Portals",
      "Secure Cloud Deployment & Hospital Networking Blueprint",
    ],
  },
  {
    slug: "second-opinion",
    number: "06",
    title: "Second Opinion & Specialist Doctor Network",
    shortTitle: "Second Opinion",
    href: "/second-opinion",
    summary:
      "A structured specialist medical consultation platform connecting patients with verified, registered medical practitioners for independent second opinions.",
    icon: "Stethoscope",
    highlights: [
      "Verified specialist doctor directory with medical registration review",
      "Secure patient accounts, medical report uploads & informed consent",
      "Structured appointment requests, consultation tracking & opinion delivery",
      "10 core specialties including Cardiology, Neurology, Oncology & more",
    ],
    deliverables: [
      "Independent Clinical Second-Opinion Report by Registered Specialists",
      "Encrypted Medical Document Storage & Consent Audit Trail",
      "Structured Consultation Scheduling & Follow-Up Status Tracking",
    ],
    disclaimer:
      "Medical opinions are provided exclusively by qualified, registered medical practitioners exercising independent clinical judgement. AI-generated content is never presented as a doctor's medical opinion. Live teleconsultations operate only once clinical workflows, doctor verification, and regulatory approvals are confirmed.",
  },
  {
    slug: "hospital-training-hr",
    number: "07",
    title: "Hospital Training & HR Solutions",
    shortTitle: "Hospital Training & HR",
    href: "/hospital-training-hr",
    summary:
      "Healthcare staff recruitment assistance, NABH awareness workshops, patient safety training, quality management capacity building, and HR process design.",
    icon: "GraduationCap",
    highlights: [
      "Clinical & non-clinical hospital recruitment assistance",
      "NABH awareness, infection control & patient safety training",
      "Quality management & internal auditor training programmes",
      "HR policy manuals, credentialing files & workforce retention planning",
    ],
    deliverables: [
      "Role-Based Staff Training Calendar & Competency Matrices",
      "HR Credentialing & Induction Documentation Kit",
      "Departmental Assessment & Refresher Workshops",
    ],
  },
  {
    slug: "hospital-signage",
    number: "08",
    title: "Hospital Signage & Infrastructure",
    shortTitle: "Hospital Signage",
    href: "/hospital-signage",
    summary:
      "Patient-friendly hospital wayfinding systems, department identification, statutory safety signage, quality displays, and infrastructure branding planning.",
    icon: "Signpost",
    highlights: [
      "Multilingual hospital wayfinding & patient flow signage planning",
      "Department identification, emergency exit & hazard safety signage",
      "Patient rights, quality charter & statutory information displays",
      "Cohesive hospital branding & facility infrastructure layout advisory",
    ],
    deliverables: [
      "Facility Wayfinding Audit & Zone Signage Map",
      "NABH-Aligned Safety & Patient Rights Display Specification",
      "Brand-Consistent Signage & Interior Graphics Guide",
    ],
  },
];

export const MEDICAL_SPECIALTIES = [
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
];

export const EMPANELMENT_DIRECTORY = {
  accreditationServices: [
    "Full NABH Accreditation Support",
    "NABH Pre-Entry / Entry-Level Certification",
    "NABH Small Healthcare Organisation (SHCO) Standards",
    "NABH Standards for Clinics & Group Practices",
    "QCI Quality Readiness Support",
    "Ayushman Bharat Quality Certification Support",
  ],
  governmentSchemesAndRegistrations: [
    "ROHINI Registration (IIB Hospital Registry)",
    "Ayushman Bharat PM-JAY Empanelment",
    "Chief Minister's Comprehensive Health Insurance Scheme (CMCHIS — Tamil Nadu)",
    "Tamil Nadu Government Employees Health Scheme",
    "CGHS Empanelment (Central Government Health Scheme)",
    "ECHS Empanelment (Ex-Servicemen Contributory Health Scheme)",
    "ESIC Empanelment (Employees' State Insurance Corporation)",
    "DGHS / DGEHS Empanelment",
  ],
  insurersAndPanels: [
    "GIPSA PPN Empanelment",
    "General Insurance Council (GIC) Empanelment",
    "Oriental Insurance",
    "New India Assurance",
    "National Insurance",
    "United India Insurance",
    "Star Health Insurance",
    "Bajaj Allianz Health Insurance",
    "Care / Religare Health Insurance",
    "Aditya Birla Health Insurance",
    "Future Generali Insurance",
    "HDFC Ergo Insurance",
    "ICICI Lombard Health Insurance",
    "IFFCO Tokio General Insurance",
    "Kotak Mahindra General Insurance",
    "Niva Bupa (Max Bupa) Health Insurance",
    "Reliance Health Insurance",
    "SBI General Insurance",
    "Tata AIG General Insurance",
    "Universal Sompo Insurance",
    "Acko General Insurance",
    "Liberty General Insurance",
  ],
  tpas: [
    "Medi Assist India TPA",
    "Family Health Plan Insurance TPA (FHPL)",
    "MD India Health Insurance TPA",
    "Paramount Health Services TPA",
    "Vipul Medcorp Insurance TPA",
    "East West Assist TPA",
    "Alankit Health Care TPA",
    "MedSave Health Insurance TPA",
    "Park Mediclaim TPA",
    "Raksha Health Insurance TPA",
    "Medicare TPA Services",
    "Safeway Insurance TPA",
    "Sunrise Medicorp TPA",
    "United Health Care Parekh India",
  ],
  documentsRequired: [
    "Hospital / clinic registration certificate",
    "Organisation chart and defined scope of services",
    "Doctor and nursing / paramedical staff credentials",
    "Statutory licences and NOCs (Fire, Pollution / BMW, AERB where applicable)",
    "Medical equipment list and preventive maintenance / calibration logs",
    "Existing policies, SOPs, and department registers",
    "Infection control and patient safety audit records",
    "Monthly quality indicator tracking sheets",
  ],
  workflowSteps: [
    {
      step: "01",
      title: "Eligibility & Baseline Review",
      desc: "Review hospital registration, bed strength, clinical specialities, and ROHINI / statutory readiness.",
    },
    {
      step: "02",
      title: "Document Gap Analysis",
      desc: "Deliver one clear checklist and prepare, format, and verify every required policy and annexure.",
    },
    {
      step: "03",
      title: "Application & Portal Filing",
      desc: "Assist with structured online and offline portal submissions with accurate supporting annexures.",
    },
    {
      step: "04",
      title: "Inspection Readiness",
      desc: "Align signage, registers, fire & biomedical compliance, and staff briefing prior to site visits.",
    },
    {
      step: "05",
      title: "Assessment Follow-Up",
      desc: "Coordinate query responses, non-conformity closures, and documentation clarifications.",
    },
    {
      step: "06",
      title: "Post-Approval Operations",
      desc: "Support tariff structuring, insurance desk claims training, renewals, and ongoing compliance.",
    },
  ],
};

export const CONSULTING_PROCESS = [
  {
    step: "01",
    title: "Discovery & Baseline Review",
    description:
      "We assess your facility profile, service scope, compliance baseline, or technology requirements to define clear priorities.",
  },
  {
    step: "02",
    title: "Gap Analysis & Roadmap",
    description:
      "Receive a structured gap report, milestone schedule, documentation checklist, and clear division of responsibilities.",
  },
  {
    step: "03",
    title: "Implementation & Capacity Building",
    description:
      "Our consultants and engineers execute SOP development, workflow redesign, software setup, and hands-on staff training.",
  },
  {
    step: "04",
    title: "Mock Audits, Go-Live & Continuity",
    description:
      "We validate operational readiness through internal audits, system testing, and post-implementation review.",
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: "Integrated Consulting + Technology",
    description:
      "Combine NABH quality governance, hospital management, insurance desk workflows, and custom healthcare software under one partner.",
  },
  {
    title: "Experienced Healthcare Leadership",
    description:
      "Led by practitioners with hands-on hospital administration, NABH coordination, quality headship, and insurance desk experience.",
  },
  {
    title: "Transparent, Evidence-Based Approach",
    description:
      "No exaggerated promises or fabricated claims—every recommendation is grounded in current standards and practical hospital workflows.",
  },
  {
    title: "Privacy & Security by Design",
    description:
      "Role-based access control, encrypted medical record handling, explicit consent logging, and DPDP-aligned data governance.",
  },
];

export const DRAFT_PROJECTS: ProjectItem[] = [
  {
    slug: "mmc-erode-operational-efficiency",
    title: "Operational Efficiency Improvement — Maniyan Medical Centre (MMC)",
    client_name: "Maniyan Medical Centre (Draft Reference)",
    location: "Erode, Tamil Nadu",
    category: "Hospital Management",
    summary:
      "Provisional portfolio reference for hospital departmental workflow review and operational efficiency support in Erode (subject to client publication approval).",
    scope: [
      "Department workflow mapping",
      "Patient waiting-time and coordination review",
      "Staff process standardisation",
    ],
    status_note: "Provisional project record from legacy company profile — pending formal case-study approval.",
  },
  {
    slug: "narayan-heart-centre-digital-strategy",
    title: "Digital Marketing & Patient Engagement — Narayan Heart Centre & Hospital",
    client_name: "Narayan Heart Centre & Hospital (Draft Reference)",
    location: "Gobichettipalayam, Tamil Nadu",
    category: "Healthcare Digital Marketing",
    summary:
      "Provisional portfolio reference covering digital outreach, hospital visibility, and patient engagement planning (subject to client approval).",
    scope: [
      "Patient engagement campaign structure",
      "Specialty awareness content",
      "Local digital presence planning",
    ],
    status_note: "Provisional project record from legacy company profile — pending formal case-study approval.",
  },
  {
    slug: "kks-hospital-nabh-accreditation-support",
    title: "NABH Accreditation Support — KKS Hospital Pvt Ltd.",
    client_name: "KKS Hospital Pvt Ltd. (Draft Reference)",
    location: "Tamil Nadu",
    category: "NABH Accreditation",
    summary:
      "Provisional portfolio reference for structured NABH quality documentation, gap assessment, and readiness preparation (subject to client approval).",
    scope: [
      "NABH baseline gap assessment",
      "SOP & manual preparation support",
      "Internal audit & staff readiness",
    ],
    status_note: "Provisional project record from legacy company profile — pending formal case-study approval.",
  },
  {
    slug: "sri-chakra-hospital-workforce-training",
    title: "Workforce Optimisation & Staff Training — Sri Chakra Hospital",
    client_name: "Sri Chakra Hospital (Draft Reference)",
    location: "Gobichettipalayam, Tamil Nadu",
    category: "Hospital Training & HR",
    summary:
      "Provisional portfolio reference for workforce planning, role alignment, and hospital staff training (subject to client approval).",
    scope: [
      "Workforce capacity & shift alignment",
      "Patient safety & quality training",
      "HR documentation organisation",
    ],
    status_note: "Provisional project record from legacy company profile — pending formal case-study approval.",
  },
];

export const DRAFT_CLIENTS = [
  { name: "Dakshin Trauma Centre & Hospital", city: "Tamil Nadu", note: "Provisional legacy reference" },
  { name: "Sri Chakra Hospital", city: "Gobichettipalayam", note: "Provisional legacy reference" },
  { name: "KKS Hospital Pvt Ltd.", city: "Tamil Nadu", note: "Provisional legacy reference" },
  { name: "Maniyan Medical Centre", city: "Erode", note: "Provisional legacy reference" },
  { name: "Palanisamy Ortho Centre & Hospital", city: "Tamil Nadu", note: "Provisional legacy reference" },
  { name: "Raguram Hospital", city: "Tamil Nadu", note: "Provisional legacy reference" },
  { name: "Ritheesh Hospital", city: "Tamil Nadu", note: "Provisional legacy reference" },
];

export const SAMPLE_BLOG_POSTS: BlogPostItem[] = [
  {
    slug: "preparing-your-hospital-for-nabh-entry-level-assessment",
    title: "How Hospitals Can Structure a Practical NABH Readiness Roadmap",
    category: "NABH Accreditation",
    excerpt:
      "A step-by-step framework covering gap assessment, departmental SOP ownership, quality indicators, and internal mock audits without disrupting daily patient care.",
    content: `Preparing a hospital or nursing home for NABH accreditation requires disciplined clinical governance rather than last-minute paperwork. A practical roadmap breaks preparation into four manageable phases:

1. Baseline Gap Assessment: Map existing infrastructure, biomedical safety, infection control, and medical record practices against the applicable NABH programme standards (Entry-Level, SHCO, or Full Accreditation).
2. SOP & Policy Ownership: Assign clear departmental champions across Nursing, OPD, IPD, OT, ICU, Pharmacy, and HR so standard operating procedures reflect real daily workflows.
3. Quality Indicators & Safety Culture: Track medication safety, infection rates, patient feedback, and incident reporting consistently through monthly quality committee reviews.
4. Internal Mock Audits: Conduct structured trace audits across patient files, emergency preparedness, and statutory compliance before filing for assessment.

Note: Self-assessments and internal mock audits are preparatory tools and do not constitute an official NABH evaluation.`,
    published_at: "2026-03-15",
    author_name: "AVP DigiCare Quality Advisory",
    read_time: "5 min read",
  },
  {
    slug: "integrating-hms-emr-for-hospital-efficiency",
    title: "Connecting Hospital Management Systems (HMS) with Clinical Quality",
    category: "Healthcare Technology",
    excerpt:
      "Why modern hospitals benefit when appointment scheduling, billing, EMR documentation, and NABH quality indicator tracking operate on unified workflows.",
    content: `Disconnected spreadsheets and legacy billing tools create blind spots for hospital leadership. When Hospital Management Systems (HMS), Electronic Medical Records (EMR), and administrative ERP tools are properly aligned, hospitals achieve faster patient turnaround, cleaner insurance pre-authorisations, and verifiable audit trails.

Key priorities during HMS implementation include role-based access control, structured clinical templates, automated appointment reminders, and clean data analytics dashboards for medical superintendents and operations teams.`,
    published_at: "2026-04-02",
    author_name: "AVP DigiCare HealthTech Team",
    read_time: "4 min read",
  },
  {
    slug: "building-compliant-second-opinion-telemedicine-workflows",
    title: "Clinical Governance & Patient Privacy in Second Opinion Platforms",
    category: "Medical Consultation",
    excerpt:
      "Essential safeguards for online second-opinion services—from medical registration verification and informed consent to DPDP-aligned report storage.",
    content: `Patients seeking specialist second opinions expect both timely access and rigorous medical accountability. Responsible second-opinion platforms must uphold four pillars:

- Verified Practitioners: Only qualified doctors with verified medical council registration should review clinical cases.
- Explicit Informed Consent: Patients must understand the scope, limitations, and emergency boundaries of remote second opinions.
- Independent Clinical Judgement: Specialists review primary diagnostic records and imaging directly—AI must never replace or pose as a doctor's clinical opinion.
- Private Document Storage: Medical reports and opinions belong in encrypted, access-controlled repositories with full audit logs.`,
    published_at: "2026-05-10",
    author_name: "AVP DigiCare Clinical Governance",
    read_time: "4 min read",
  },
];

export const HOME_FAQS = [
  {
    q: "Which NABH programme should our hospital or clinic consider first?",
    a: "The right programme depends on your bed strength, clinical scope, and current documentation maturity. Entry-Level or Small Healthcare Organisation (SHCO) standards are often suited for smaller or mid-sized facilities, while multi-speciality hospitals may pursue full accreditation. Our team helps evaluate the right pathway during an initial review.",
  },
  {
    q: "Does AVP DigiCare guarantee NABH accreditation or official NABH approval?",
    a: "No. AVP DigiCare Consulting Services is an independent healthcare consulting partner. We are not officially affiliated with NABH, and accreditation decisions rest solely with the accrediting body following formal assessment.",
  },
  {
    q: "Can we engage AVP DigiCare for both hospital IT software and consulting?",
    a: "Yes. Our IT Solutions & Healthcare Technology division builds and integrates HMS, hospital ERP, EMR/EHR modules, custom portals, analytics dashboards, and ethical automation alongside our quality and operations consulting.",
  },
  {
    q: "How does the Second Opinion platform ensure clinical safety and privacy?",
    a: "Every specialist profile requires credential and medical registration verification by administrators before activation. Medical documents are stored privately with role-based access and patient consent tracking, and AI-generated output is never presented as a doctor's medical opinion.",
  },
  {
    q: "How do I schedule a consultation or contact the AVP DigiCare team?",
    a: "You can submit an enquiry or book a consultation directly on this website, use our NABH Readiness Assessment tool, or email avpdigicare@gmail.com. Business telephone and WhatsApp lines are centrally managed through our verified admin settings.",
  },
];

export interface LocationPageConfig {
  slug: string;
  city: string;
  region: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  heroSummary: string;
  localContext: string;
  focusAreas: string[];
  hospitalTypes: string[];
}

export const LOCATION_PAGES: Record<string, LocationPageConfig> = {
  "nabh-consultant-chennai": {
    slug: "nabh-consultant-chennai",
    city: "Chennai",
    region: "Chennai Metropolitan Region, Tamil Nadu",
    title: "NABH Accreditation & Hospital Consulting in Chennai",
    metaTitle: "NABH Consultant in Chennai | Hospital Quality & Tech | AVP DigiCare",
    metaDescription:
      "Independent NABH accreditation consulting, hospital operations management, insurance desk setup, and healthcare IT solutions for hospitals and clinics in Chennai.",
    heroSummary:
      "Supporting tertiary care centres, specialty hospitals, and urban clinics across Chennai with structured NABH readiness, clinical governance, and healthcare software modernisation.",
    localContext:
      "Chennai serves as a major referral hub for multi-speciality care, surgical centres, and medical tourism across South India. High patient volumes and stringent insurer empanelment standards require disciplined quality systems, infection control audits, and integrated Hospital Management Systems (HMS).",
    focusAreas: [
      "Full NABH & Entry-Level readiness for urban multi-speciality and day-care surgical centres",
      "Insurance desk structuring, pre-authorisation turnaround, and TPA empanelment documentation",
      "Digital transformation: EMR workflows, appointment portals, and executive analytics dashboards",
      "On-site mock audits, biomedical safety checks, and nursing competency workshops",
    ],
    hospitalTypes: [
      "Multi-speciality tertiary hospitals",
      "Single-speciality surgical & cardiac centres",
      "Fertility, eye, and dental specialty clinics",
      "Diagnostic and imaging centres",
    ],
  },
  "nabh-consultant-erode": {
    slug: "nabh-consultant-erode",
    city: "Erode",
    region: "Kavindapadi, Bhavani & Erode District, Tamil Nadu",
    title: "NABH Consultant & Hospital Advisory in Erode",
    metaTitle: "NABH Consultant in Erode | AVP DigiCare Consulting Services",
    metaDescription:
      "Headquartered in Kavindapadi, Erode District—AVP DigiCare provides NABH quality consulting, hospital management, staff training, and IT solutions across Erode & Gobichettipalayam.",
    heroSummary:
      "Based in Kavindapadi (Bhavani Taluk, Erode District), AVP DigiCare works closely with hospitals, trauma centres, and nursing homes across Erode, Bhavani, Perundurai, and Gobichettipalayam.",
    localContext:
      "Growing regional hospitals in Erode District balance strong community trust with increasing expectations around patient safety, statutory compliance, and cashless insurance readiness. Being locally rooted enables responsive on-site handholding for documentation, staff induction, and mock assessments.",
    focusAreas: [
      "Hands-on NABH Entry-Level & SHCO implementation for 20-to-150 bed regional hospitals",
      "Practical departmental SOPs for trauma care, orthopaedics, maternity, and ICU units",
      "Hospital workforce optimisation, nursing training, and HR credentialing files",
      "Hospital signage, wayfinding layout, and patient information displays",
    ],
    hospitalTypes: [
      "District trauma and orthopaedic centres",
      "Maternity, paediatric, and nursing homes",
      "Taluk-level multi-speciality hospitals",
      "Diagnostic laboratories & polyclinics",
    ],
  },
  "nabh-consultant-coimbatore": {
    slug: "nabh-consultant-coimbatore",
    city: "Coimbatore",
    region: "Coimbatore & Kongu Region, Tamil Nadu",
    title: "NABH Accreditation & Healthcare Technology Consulting in Coimbatore",
    metaTitle: "NABH Consultant in Coimbatore | Hospital IT & Quality | AVP DigiCare",
    metaDescription:
      "NABH consulting, hospital workflow optimisation, and custom healthcare IT solutions for Coimbatore hospitals, specialty institutes, and nursing homes.",
    heroSummary:
      "Partnering with Coimbatore's advancing healthcare institutions to align clinical quality standards, hospital ERP workflows, and patient-centric digital services.",
    localContext:
      "Coimbatore's healthcare ecosystem combines established medical institutions with rapidly scaling specialty clinics serving western Tamil Nadu and neighbouring Kerala. Maintaining consistent clinical documentation, NABH renewal readiness, and scalable IT systems is essential for sustainable growth.",
    focusAreas: [
      "Continuous NABH compliance maintenance and surveillance audit preparation",
      "Hospital ERP, billing integration, and clinical analytics for multi-branch groups",
      "Ethical healthcare digital marketing and specialty outreach campaigns",
      "Quality committee governance and clinical audit indicator design",
    ],
    hospitalTypes: [
      "Specialty medical institutes & heart centres",
      "Multi-branch clinic networks",
      "Mid-sized corporate & trust hospitals",
      "Rehabilitation and day-care centres",
    ],
  },
  "nabh-consultant-salem": {
    slug: "nabh-consultant-salem",
    city: "Salem",
    region: "Salem & Surrounding Districts, Tamil Nadu",
    title: "NABH Quality & Hospital Management Consulting in Salem",
    metaTitle: "NABH Consultant in Salem | Hospital Management | AVP DigiCare",
    metaDescription:
      "End-to-end NABH accreditation advisory, insurance empanelment support, and staff training for hospitals and clinics in Salem, Tamil Nadu.",
    heroSummary:
      "Helping hospitals and nursing homes in Salem build reliable patient safety protocols, streamline insurance desk operations, and prepare systematically for NABH assessments.",
    localContext:
      "As a key healthcare hub connecting central and northern Tamil Nadu districts, Salem hospitals handle diverse acute and chronic caseloads. Structured SOPs, emergency preparedness drills, and streamlined TPA billing workflows significantly reduce operational friction.",
    focusAreas: [
      "Step-by-step gap assessment and NABH documentation tailored to mid-sized hospitals",
      "Insurance desk setup, cashless claim checklists, and empanelment readiness",
      "Staff awareness workshops on infection control, biomedical waste, and fire safety",
      "HMS implementation support and digital patient appointment workflows",
    ],
    hospitalTypes: [
      "Regional multi-speciality hospitals",
      "Orthopaedic & surgical nursing homes",
      "Emergency & critical care facilities",
      "Outpatient specialty clinics",
    ],
  },
  "nabh-consultant-namakkal": {
    slug: "nabh-consultant-namakkal",
    city: "Namakkal",
    region: "Namakkal, Tiruchengode & Rasipuram, Tamil Nadu",
    title: "NABH Accreditation & Clinic Consulting in Namakkal",
    metaTitle: "NABH Consultant in Namakkal | SHCO & Clinic Quality | AVP DigiCare",
    metaDescription:
      "Practical NABH Entry-Level, SHCO, and clinic quality consulting, hospital signage, and IT workflow support for healthcare facilities in Namakkal District.",
    heroSummary:
      "Delivering practical, cost-conscious NABH quality systems, staff training, and hospital software guidance for nursing homes and hospitals across Namakkal, Tiruchengode, and Rasipuram.",
    localContext:
      "Small and medium healthcare organisations across Namakkal District need accreditation frameworks that strengthen patient safety without creating unmanageable administrative overhead. We design lean, practical SOPs and training modules suited to your team size.",
    focusAreas: [
      "Small Healthcare Organisation (SHCO) & Entry-Level NABH readiness consulting",
      "Lean medical record keeping, consent forms, and medication safety checklists",
      "Hospital wayfinding, department identification, and statutory safety signage",
      "Affordable clinic/hospital billing & appointment software integration",
    ],
    hospitalTypes: [
      "Small Healthcare Organisations (under 50 beds)",
      "Maternity and general nursing homes",
      "Polyclinics and diagnostic labs",
      "Specialty consultation centres",
    ],
  },
  "nabh-consultant-tamil-nadu": {
    slug: "nabh-consultant-tamil-nadu",
    city: "Tamil Nadu",
    region: "Statewide Hospital Advisory across Tamil Nadu",
    title: "NABH Accreditation & Healthcare Consulting Across Tamil Nadu",
    metaTitle: "NABH Consultant in Tamil Nadu | AVP DigiCare Consulting Services",
    metaDescription:
      "Statewide NABH accreditation consulting, hospital management, healthcare IT solutions, and staff training across Chennai, Erode, Coimbatore, Salem, Namakkal, and Madurai.",
    heroSummary:
      "Comprehensive healthcare quality consulting, hospital management, insurance desk advisory, and custom HealthTech deployment for institutions across Tamil Nadu.",
    localContext:
      "From metropolitan medical hubs to district-headquarter nursing homes, hospitals across Tamil Nadu face common challenges: regulatory compliance, insurance empanelment requirements, skilled staff retention, and digital workflow modernisation. AVP DigiCare delivers hybrid remote documentation plus structured on-site visits statewide.",
    focusAreas: [
      "Statewide coverage with Erode District headquarters and hybrid remote + on-site delivery",
      "All 8 divisions: NABH quality, hospital management, insurance, digital marketing, IT, HR & signage",
      "Preliminary online NABH Readiness Assessment with downloadable gap-analysis reports",
      "Long-term partner for hospital growth, compliance governance, and technology scale",
    ],
    hospitalTypes: [
      "Tertiary multi-speciality hospitals",
      "District nursing homes & SHCOs",
      "Specialty eye, ortho, cardiac & maternity hospitals",
      "Diagnostic and outpatient clinics",
    ],
  },
};
