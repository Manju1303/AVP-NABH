import { EngagementScope, LeadershipMember, PublicSettings, ServiceDivision } from "@/types";

export const DEFAULT_PUBLIC_SETTINGS: PublicSettings = {
  business_name: "AVP DigiCare Consulting Services",
  brand_name: "AVP DigiCare",
  tagline: "Your Complete Partner in Healthcare Excellence.",
  primary_phone: "",
  whatsapp_number: "",
  contact_email: "avpdigicare@gmail.com",
  office_address: "Kavindapadi, Bhavani Taluk, Erode District, Tamil Nadu, India",
};

export const NINE_SERVICES: ServiceDivision[] = [
  {
    number: "01",
    slug: "nabh-accreditation",
    category: "Healthcare Consulting",
    title: "Hospital Accreditation & Quality Consulting",
    shortTitle: "Accreditation & Quality",
    href: "/nabh-accreditation",
    summary:
      "Structured advisory for NABH, Pre-Entry, NABL, and QCI quality preparedness—covering gap assessments, SOP implementation, audits, and patient safety.",
    icon: "ShieldCheck",
    offerings: [
      "NABH Accreditation Support",
      "NABH Pre-Entry and Entry-Level Support",
      "NABH Documentation and Implementation",
      "Hospital Quality Management Systems",
      "QCI Certification Support",
      "NABL Accreditation Support",
      "Internal Audits & Mock Assessments",
      "Hospital Gap Assessments",
      "Patient Safety & Infection Control",
      "Quality Improvement & Standard Operating Procedures",
      "Staff Training and Compliance Preparation",
    ],
    disclaimer:
      "AVP DigiCare Consulting Services provides independent quality advisory. We are not affiliated with NABH, NABL, or QCI and do not guarantee certification outcomes.",
  },
  {
    number: "02",
    slug: "insurance-empanelment",
    category: "Healthcare Consulting",
    title: "Hospital Empanelment & Insurance Consulting",
    shortTitle: "Empanelment & Insurance",
    href: "/insurance-empanelment",
    summary:
      "End-to-end empanelment readiness and documentation assistance across TPAs, health insurers, government schemes, GIPSA/GIC panels, and ROHINI registration.",
    icon: "FileCheck2",
    offerings: [
      "TPA Empanelment (Medi Assist, MDIndia, Paramount, FHPL, Vidal, Raksha, MedSave, Alankit & others)",
      "Insurance Company Empanelment (Star Health, PSU & private insurers)",
      "Government & Institutional Schemes (PM-JAY, CGHS, ECHS, ESIC, DGHS, DGEHS, GIC & GIPSA)",
      "ROHINI Registration & Hospital Registration Guidance",
      "Eligibility Assessment, Application Preparation & Submission Assistance",
      "Inspection Preparation, Empanelment Renewal & Claims Process Guidance",
    ],
    disclaimer:
      "Empanelment approvals depend solely on the respective insurer, TPA, or scheme authority. AVP DigiCare does not imply official partnerships or guaranteed panel approval.",
  },
  {
    number: "03",
    slug: "hospital-management",
    category: "Healthcare Consulting",
    title: "Hospital Management Consulting",
    shortTitle: "Hospital Management",
    href: "/hospital-management",
    summary:
      "Practical planning, workflow optimisation, workforce management, and performance analysis to help hospitals operate reliably and grow sustainably.",
    icon: "Building2",
    offerings: [
      "Hospital Setup and Planning Support",
      "Hospital Operations Consulting & Operational Management",
      "Workflow Optimisation & Department Coordination",
      "Human Resource Planning & Staff Management",
      "Administrative Consulting & Process Improvement",
      "Performance Analysis, Operational Efficiency & Growth Strategy",
    ],
  },
  {
    number: "04",
    slug: "hospital-support",
    category: "Hospital Support",
    title: "Hospital Support & Integrated Solutions",
    shortTitle: "Integrated Hospital Support",
    href: "/hospital-support",
    headline: "Complete Support for Every Stage of Hospital Operations.",
    summary:
      "Coordinated operational, compliance, infrastructure, and staffing assistance designed to keep clinical teams focused on patient care.",
    icon: "Layers",
    offerings: [
      "Hospital Documentation Assistance",
      "Hospital Registration and Compliance Guidance",
      "Hospital Infrastructure & Department Setup Support",
      "Hospital Signage, Wayfinding, Safety & Information Signage",
      "Biomedical Waste Management Coordination",
      "Fire and Safety Compliance Coordination",
      "Hospital Staff Recruitment Assistance & Staff Training",
      "Quality Awareness Programmes, Administrative Support & Hospital Branding",
    ],
  },
  {
    number: "05",
    slug: "it-solutions",
    category: "Technology & Growth",
    title: "IT Solutions & Healthcare Technology",
    shortTitle: "IT Solutions",
    href: "/it-solutions",
    summary:
      "Modern hospital software, ERP, EMR/EHR integration, custom web and mobile applications, cloud infrastructure, analytics, and practical workflow automation.",
    icon: "Cpu",
    offerings: [
      "Hospital Management Systems (HMS) & Hospital ERP Solutions",
      "Appointment Management, Billing & Administration Systems",
      "EMR/EHR Integration & Telemedicine Technology Integration",
      "Custom Hospital Software, Website & Mobile App Development",
      "Healthcare Digital Transformation & AI-Powered Automation",
      "Healthcare Chatbots & Data Analytics Reporting",
      "Cloud Infrastructure, Networking Solutions & IT Support",
    ],
    disclaimer:
      "Technology modules and integrations are scoped specifically to each hospital's infrastructure and verified operational requirements.",
  },
  {
    number: "06",
    slug: "healthcare-digital-marketing",
    category: "Technology & Growth",
    title: "Healthcare Digital Marketing",
    shortTitle: "Digital Marketing",
    href: "/healthcare-digital-marketing",
    summary:
      "Ethical hospital branding, accessible website development, medical SEO, Google Business Profile management, and patient engagement campaigns.",
    icon: "Megaphone",
    offerings: [
      "Healthcare Website Development",
      "Search Engine Optimisation (SEO)",
      "Google Business Profile Management",
      "Social Media Management & Google Ads",
      "Hospital Branding & Digital Patient Engagement",
      "Online Reputation Management & Healthcare Content Strategy",
    ],
  },
  {
    number: "07",
    slug: "hospital-training-hr",
    category: "Hospital Support",
    title: "Hospital Training & HR",
    shortTitle: "Training & HR",
    href: "/hospital-training-hr",
    summary:
      "Structured NABH awareness, patient safety, quality training, recruitment assistance, and healthcare HR process development for hospital teams.",
    icon: "GraduationCap",
    offerings: [
      "NABH Awareness Training & Hospital Quality Training",
      "Patient Safety Training & Staff Development",
      "HR Process Development & Recruitment Assistance",
      "Hospital Administration Training & Professional Development",
    ],
  },
  {
    number: "08",
    slug: "hospital-signage",
    category: "Hospital Support",
    title: "Hospital Signage & Infrastructure",
    shortTitle: "Signage & Infrastructure",
    href: "/hospital-signage",
    summary:
      "Clear hospital wayfinding, department identification, statutory safety signage, patient information displays, and facility branding support.",
    icon: "Signpost",
    offerings: [
      "Hospital Wayfinding & Directional Signage",
      "Department Identification",
      "Safety Signage & Quality and Compliance Signage",
      "Patient Information Signage",
      "Hospital Branding & Infrastructure Planning Support",
    ],
  },
  {
    number: "09",
    slug: "second-opinion",
    category: "Specialist Network",
    title: "Specialist Doctor Network & Second Opinion",
    shortTitle: "Second Opinion",
    href: "/second-opinion",
    headline: "Expert Medical Opinions. Greater Clarity. Better-Informed Decisions.",
    summary:
      "Connect with qualified medical specialists for independent reviews of diagnoses, medical reports and treatment options through AVP DigiCare's specialist doctor network.",
    icon: "Stethoscope",
    offerings: [
      "Independent specialist clinical review of diagnoses and reports",
      "Multi-speciality medical opinion coordination",
      "Secure medical report sharing and privacy safeguards",
      "Informed consent and Indian telemedicine compliance protocols",
    ],
    disclaimer:
      "AVP DigiCare is not itself a medical practitioner. Specialist opinions are provided solely by qualified, credential-verified doctors and are not intended for emergency care.",
  },
];

export const EMPANELMENT_GROUPS = [
  {
    id: "tpa",
    title: "A. TPA Empanelment",
    summary: "Structured dossier preparation and coordination for Third Party Administrator panels.",
    items: [
      "Medi Assist",
      "MDIndia",
      "Paramount Health Services",
      "FHPL (Family Health Plan Insurance TPA)",
      "Vidal Health",
      "Raksha TPA",
      "MedSave",
      "Alankit",
      "Other applicable TPAs",
    ],
  },
  {
    id: "insurance",
    title: "B. Insurance Company Empanelment",
    summary: "Documentation and eligibility readiness for public and private health insurers.",
    items: [
      "Star Health",
      "New India Assurance",
      "United India Insurance",
      "National Insurance",
      "Oriental Insurance",
      "HDFC ERGO",
      "ICICI Lombard",
      "Bajaj Allianz",
      "Tata AIG",
      "Aditya Birla Health Insurance",
      "Other applicable insurance providers",
    ],
  },
  {
    id: "government",
    title: "C. Government & Institutional Schemes",
    summary: "Application preparation and compliance readiness for public and institutional panels.",
    items: [
      "Ayushman Bharat PM-JAY",
      "CGHS (Central Government Health Scheme)",
      "ECHS (Ex-Servicemen Contributory Health Scheme)",
      "ESIC (Employees' State Insurance Corporation)",
      "DGHS",
      "DGEHS (where applicable)",
      "GIC and GIPSA Panels",
    ],
  },
  {
    id: "registration",
    title: "D. Registration & Documentation",
    summary: "End-to-end file assembly, inspection readiness, renewals, and claims desk guidance.",
    items: [
      "ROHINI Registration Assistance",
      "Hospital Registration Guidance",
      "Empanelment Documentation & Application Preparation",
      "Eligibility Assessment & Application Submission Assistance",
      "Inspection Preparation & Empanelment Renewal Support",
      "Claims Process Guidance & Insurance Coordination",
    ],
  },
];

export const SECOND_OPINION_SPECIALTIES = [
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

export const SECOND_OPINION_STEPS = [
  { step: "01", title: "Submit Your Medical Enquiry", desc: "Share your specialty requirement and preferred consultation details." },
  { step: "02", title: "Connect With a Relevant Specialist", desc: "Our coordination team routes your case to a verified specialist once onboarded." },
  { step: "03", title: "Share Medical Reports Securely", desc: "Diagnostic summaries and imaging are exchanged through private, consent-backed channels." },
  { step: "04", title: "Specialist Reviews Your Case", desc: "A qualified, registered clinician exercises independent judgement on your records." },
  { step: "05", title: "Receive an Independent Medical Opinion", desc: "Review clear clinical guidance to support informed discussions with your treating doctor." },
];

export const LEADERSHIP_TEAM: LeadershipMember[] = [
  {
    initials: "MP",
    name: "M. Pooranachandran",
    role: "Managing Director",
    focus:
      "Leads hospital administration advisory, business development, insurance management coordination, clinical service delivery alignment, and NABH compliance coordination.",
    highlights: [
      "Hospital administration and operational workflow structuring",
      "NABH coordinator experience supporting initial accreditation and renewal readiness",
      "Insurance management and integrated healthcare technology alignment",
    ],
    linkedinUrl: "https://in.linkedin.com/in/pooranachandran-ms",
  },
  {
    initials: "PL",
    name: "Dr. Pushpalatha",
    role: "Managing Partner",
    focus:
      "Guides hospital quality systems, NABH standard implementation, patient safety protocols, internal audits, SOP documentation, and healthcare staff training.",
    highlights: [
      "Hospital quality management and NABH compliance implementation",
      "Patient safety protocols, internal audits, and SOP standardisation",
      "Staff training and continuous process improvement leadership",
    ],
  },
  {
    initials: "MK",
    name: "Manjunath K",
    role: "Head — IT Solutions & Healthcare Technology · AI Engineer & Agentic Coder",
    focus:
      "Leads AVP DigiCare's healthcare technology division, architecting hospital software systems, web and mobile platforms, AI workflow automation, and cloud infrastructure.",
    highlights: [
      "Hospital Management Systems (HMS), ERP, and EMR/EHR workflow engineering",
      "AI-powered automation, healthcare chatbots, and agentic software systems",
      "Custom web/mobile development, data analytics, and cloud infrastructure",
    ],
    email: "manjunathmanjunath5282@gmail.com",
    portfolioUrl: "https://manju1303.github.io/Portfolio/",
    linkedinUrl: "https://www.linkedin.com/in/manjunathkrishnamoorthy",
  },
];

export const WHY_AVP_DIFFERENTIATORS = [
  {
    title: "Comprehensive Healthcare Services",
    description:
      "Nine integrated divisions covering accreditation, empanelment, operations, technology, staffing, and specialist medical opinions.",
  },
  {
    title: "Healthcare-Focused Consulting",
    description:
      "Advisory shaped specifically for hospitals, nursing homes, clinics, and diagnostic centres rather than generic business templates.",
  },
  {
    title: "Integrated Support Solutions",
    description:
      "Practical coordination across documentation, statutory compliance, signage, biomedical waste, fire safety, and staff readiness.",
  },
  {
    title: "Technology-Driven Approach",
    description:
      "Connect clinical governance with HMS, ERP, EMR/EHR integrations, digital portals, and operational analytics.",
  },
  {
    title: "Specialist Medical Network",
    description:
      "Structured second-opinion workflows built around credential verification, informed consent, and clinical independence.",
  },
  {
    title: "Practical Implementation Support",
    description:
      "Step-by-step execution alongside hospital administrators and clinical heads without disrupting daily patient care.",
  },
];

export const WORKING_APPROACH = [
  {
    step: "01",
    title: "Understand",
    description: "Review your facility profile, clinical scope, operational gaps, and immediate priorities.",
  },
  {
    step: "02",
    title: "Strategise",
    description: "Define a clear roadmap across accreditation, empanelment, workflows, or technology systems.",
  },
  {
    step: "03",
    title: "Implement",
    description: "Execute documentation, portal filings, staff training, infrastructure setup, or software integration.",
  },
  {
    step: "04",
    title: "Support and Improve",
    description: "Conduct audits, resolve queries, train teams, and sustain long-term operational quality.",
  },
];

export const ENGAGEMENT_SCOPES: EngagementScope[] = [
  {
    title: "Accreditation & Quality System Implementation",
    category: "Accreditation & Quality",
    description:
      "Gap assessment, departmental SOP manuals, quality indicators, internal audits, and mock assessments for hospitals and nursing homes.",
    deliverables: [
      "NABH & QCI compliance gap checklist",
      "Departmental policy manuals and registers",
      "Staff quality training and mock audit review",
    ],
  },
  {
    title: "Hospital Empanelment & Insurance Desk Structuring",
    category: "Empanelment & Insurance",
    description:
      "ROHINI registration, TPA and insurer dossier preparation, government scheme readiness, and hospital insurance desk SOPs.",
    deliverables: [
      "TPA, insurer & scheme application dossiers",
      "Pre-authorisation and claims process guidance",
      "Inspection readiness and renewal tracking",
    ],
  },
  {
    title: "Hospital Operations, Support & HealthTech Modernisation",
    category: "Operations & Technology",
    description:
      "Department workflow optimisation, wayfinding signage planning, HMS/ERP advisory, and healthcare digital presence.",
    deliverables: [
      "OPD/IPD workflow and workforce alignment",
      "Safety, directional and patient information signage plan",
      "HMS, appointment system and website architecture",
    ],
  },
];
