import { LeadershipMember, PublicSettings, ServiceDivision } from "@/types";

export const DEFAULT_PUBLIC_SETTINGS: PublicSettings = {
  business_name: "AVP DigiCare Consulting Services",
  brand_name: "AVP DigiCare",
  tagline: "Advancing Healthcare Through Quality, Technology & Expertise.",
  primary_phone: "",
  whatsapp_number: "",
  contact_email: "avpdigicare@gmail.com",
  office_address: "Kavindapadi, Bhavani Taluk, Erode District, Tamil Nadu, India",
};

export const TRUST_AREAS = [
  { label: "Healthcare Quality", icon: "ShieldCheck" },
  { label: "Hospital Consulting", icon: "Building2" },
  { label: "Accreditation Support", icon: "ClipboardCheck" },
  { label: "Healthcare Technology", icon: "Cpu" },
  { label: "Insurance Empanelment", icon: "FileCheck2" },
  { label: "Specialist Medical Support", icon: "Stethoscope" },
];

export const EIGHT_SERVICES: ServiceDivision[] = [
  {
    id: "nabh",
    number: "01",
    title: "NABH Accreditation & Quality Consulting",
    shortTitle: "NABH & Quality",
    href: "/services#nabh",
    summary:
      "Structured guidance across Entry-Level, Pre-Entry, SHCO, and Full Accreditation standards, documentation, internal audits, and patient safety.",
    icon: "ShieldCheck",
    offerings: [
      "NABH Entry-Level and Pre-Entry support",
      "SHCO and Full Accreditation guidance",
      "Documentation and SOP development",
      "Internal audits and readiness assessments",
      "Quality management systems",
      "Patient safety and infection control",
    ],
    disclaimer:
      "AVP DigiCare provides independent consulting support and is not officially affiliated with NABH. Accreditation outcomes are decided solely by the accrediting body.",
  },
  {
    id: "management",
    number: "02",
    title: "Hospital Management & Consulting",
    shortTitle: "Hospital Management",
    href: "/services#management",
    summary:
      "Practical hospital administration, operational improvement, workflow optimisation, and performance management for sustainable clinical delivery.",
    icon: "Building2",
    offerings: [
      "Hospital administration advisory",
      "Operational improvement",
      "Department workflow optimisation",
      "Performance management frameworks",
      "Hospital development support",
    ],
  },
  {
    id: "empanelment",
    number: "03",
    title: "Insurance, TPA & Hospital Empanelment",
    shortTitle: "Insurance & TPA Empanelment",
    href: "/services#empanelment",
    summary:
      "Empanelment application assistance, TPA and insurer coordination, claims workflow guidance, and hospital network onboarding support.",
    icon: "FileCheck2",
    offerings: [
      "Insurance empanelment assistance",
      "TPA coordination",
      "Documentation support",
      "Claims workflow assistance",
      "Hospital network onboarding support",
    ],
    disclaimer:
      "Empanelment decisions rest solely with the respective insurers, TPAs, or scheme authorities.",
  },
  {
    id: "marketing",
    number: "04",
    title: "Healthcare Digital Marketing",
    shortTitle: "Digital Marketing",
    href: "/services#marketing",
    summary:
      "Accessible hospital websites, healthcare branding, medical SEO, ethical digital campaigns, and patient engagement strategies.",
    icon: "Megaphone",
    offerings: [
      "Hospital websites",
      "Healthcare branding",
      "Search engine optimisation (SEO)",
      "Digital campaigns",
      "Social media management",
      "Patient engagement strategies",
    ],
  },
  {
    id: "it-solutions",
    number: "05",
    title: "Healthcare IT & Technology Solutions",
    shortTitle: "IT Solutions",
    href: "/it-solutions",
    summary:
      "Hospital Management Systems, ERP, EMR/EHR integrations, custom healthcare software, AI workflow automation, analytics, and cloud infrastructure.",
    icon: "Cpu",
    offerings: [
      "Hospital Management Systems (HMS)",
      "Hospital ERP",
      "EMR/EHR integrations",
      "Custom software development & healthcare applications",
      "AI-powered automation",
      "Analytics dashboards & cloud solutions",
    ],
  },
  {
    id: "second-opinion",
    number: "06",
    title: "Second Opinion & Specialist Doctor Network",
    shortTitle: "Second Opinion",
    href: "/second-opinion",
    summary:
      "Connecting patients with qualified medical specialists for independent medical second opinions and confidential report coordination.",
    icon: "Stethoscope",
    offerings: [
      "Specialist doctor consultations",
      "Independent medical second opinions",
      "Patient support",
      "Medical document coordination",
    ],
    disclaimer:
      "AVP DigiCare is not a medical practitioner and does not provide emergency care. Opinions are delivered strictly by credential-verified clinicians.",
  },
  {
    id: "training",
    number: "07",
    title: "Hospital Training & HR Solutions",
    shortTitle: "Training & HR",
    href: "/services#training",
    summary:
      "NABH awareness training, staff development, hospital workforce training, recruitment assistance, and operational quality workshops.",
    icon: "GraduationCap",
    offerings: [
      "NABH awareness training",
      "Staff development",
      "Hospital workforce training",
      "Recruitment assistance",
      "Quality and operational training",
    ],
  },
  {
    id: "signage",
    number: "08",
    title: "Hospital Signage & Infrastructure Solutions",
    shortTitle: "Signage & Infrastructure",
    href: "/services#signage",
    summary:
      "Clear hospital signage, wayfinding systems, statutory displays, department identification, and healthcare infrastructure branding.",
    icon: "Signpost",
    offerings: [
      "Hospital signage",
      "Wayfinding systems",
      "Statutory displays",
      "Department identification",
      "Healthcare infrastructure branding",
    ],
  },
];

export const NABH_SPOTLIGHT_ITEMS = [
  "NABH readiness assessment",
  "Documentation and SOPs",
  "Internal audits",
  "Quality indicators",
  "Infection prevention and control",
  "Staff training",
  "Continuous improvement",
];

export const IT_SOLUTIONS_CAPABILITIES = [
  "Hospital Management Systems",
  "Hospital ERP",
  "EMR/EHR Integrations",
  "Custom Healthcare Applications",
  "Appointment Management",
  "Patient Management",
  "AI-Powered Automation",
  "Healthcare Analytics",
  "Cloud Infrastructure",
];

export const EMPANELMENT_ACCORDION_GROUPS = [
  {
    id: "tpa",
    title: "TPA Coordination & Empanelment Support",
    summary: "Structured documentation assistance across Third Party Administrators.",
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
    id: "insurers",
    title: "Insurance Company Empanelment Documentation",
    summary: "Eligibility review and application readiness for public and private health insurers.",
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
    id: "schemes",
    title: "Government Schemes, ROHINI & Onboarding",
    summary: "Documentation preparation and claims workflow guidance for hospital networks.",
    items: [
      "Ayushman Bharat PM-JAY",
      "CGHS, ECHS, ESIC & DGHS/DGEHS (where applicable)",
      "GIC and GIPSA panels",
      "ROHINI Registration assistance",
      "Inspection preparation & renewal support",
      "Claims workflow assistance",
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

export const SECOND_OPINION_SAFEGUARDS = [
  {
    title: "Doctor Qualification Verification",
    desc: "Practitioner qualifications and medical council registrations are verified prior to listing or case assignment.",
  },
  {
    title: "Explicit Patient Consent",
    desc: "Consultations follow structured informed consent and Indian telemedicine transparency standards.",
  },
  {
    title: "Confidential Document Handling",
    desc: "Medical records and reports are never exposed publicly and remain restricted to authorised review.",
  },
  {
    title: "Specialist Coordination",
    desc: "Independent specialist opinions support clarity alongside your primary treating physician.",
  },
];

export const LEADERSHIP_TEAM: LeadershipMember[] = [
  {
    initials: "MP",
    name: "M. Pooranachandran",
    role: "Managing Director",
    bio: "Leads hospital administration advisory, business development, insurance management coordination, clinical service delivery alignment, and NABH compliance coordination.",
    highlights: [
      "Hospital administration & operational workflow alignment",
      "NABH coordinator experience for accreditation readiness",
      "Insurance management & business development",
    ],
    linkedinUrl: "https://in.linkedin.com/in/pooranachandran-ms",
  },
  {
    initials: "PL",
    name: "Dr. Pushpalatha",
    role: "Managing Partner",
    bio: "Guides hospital quality systems, NABH standard implementation, patient safety protocols, internal audits, SOP documentation, and healthcare staff training.",
    highlights: [
      "Hospital quality management & NABH implementation",
      "Patient safety protocols, internal audits & SOPs",
      "Staff training & continuous process improvement",
    ],
  },
  {
    initials: "MK",
    name: "Manjunath K",
    role: "Head — IT Solutions & Healthcare Technology",
    bio: "Leads AVP DigiCare's healthcare technology division, architecting hospital software systems, web and mobile platforms, workflow automation, and cloud infrastructure.",
    highlights: [
      "Hospital Management Systems (HMS), ERP & EMR workflows",
      "Healthcare workflow automation & digital portals",
      "Custom web/mobile applications & cloud infrastructure",
    ],
    email: "manjunathmanjunath5282@gmail.com",
    portfolioUrl: "https://manju1303.github.io/Portfolio/",
    linkedinUrl: "https://www.linkedin.com/in/manjunathkrishnamoorthy",
  },
];

export const HOW_WE_WORK_STEPS = [
  {
    step: "01",
    title: "Understand",
    description: "Understand the hospital's requirements and objectives.",
  },
  {
    step: "02",
    title: "Assess",
    description: "Evaluate current operations, quality and technology requirements.",
  },
  {
    step: "03",
    title: "Implement",
    description: "Provide consulting, documentation, training and technology support.",
  },
  {
    step: "04",
    title: "Improve",
    description: "Support continuous improvement and operational excellence.",
  },
];
