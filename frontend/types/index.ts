export type UserRole =
  | "SUPER_ADMIN"
  | "BUSINESS_ADMIN"
  | "DOCTOR"
  | "PATIENT"
  | "CONTENT_EDITOR";

export type LeadStatus =
  | "NEW"
  | "CONTACTED"
  | "QUALIFIED"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED";

export interface PublicSettings {
  business_name: string;
  brand_name: string;
  tagline: string;
  primary_phone: string;
  secondary_phone: string;
  whatsapp_number: string;
  contact_email: string;
  office_address: string;
  telemedicine_enabled: boolean;
  payments_enabled: boolean;
  phone_verified: boolean;
}

export interface AuthUser {
  id: number;
  email: string;
  full_name: string;
  phone?: string | null;
  role: UserRole;
  is_active: boolean;
}

export interface DivisionItem {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  href: string;
  summary: string;
  icon: string;
  highlights: string[];
  deliverables: string[];
  disclaimer?: string;
}

export interface DoctorPublic {
  id: number;
  slug: string;
  full_name: string;
  qualification: string;
  specialty: string;
  registration_number: string;
  registration_council: string;
  experience_years?: number | null;
  bio: string;
  languages: string;
  consultation_mode: string;
  verification_status: string;
  is_featured: boolean;
}

export interface ProjectItem {
  id?: number;
  slug: string;
  title: string;
  client_name: string;
  location: string;
  category: string;
  summary: string;
  scope: string[];
  status_note: string;
}

export interface BlogPostItem {
  id?: number;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  published_at: string;
  author_name: string;
  read_time: string;
}

export interface AssessmentSection {
  id: number;
  code: string;
  title: string;
  description: string;
  order_index: number;
  questions: AssessmentQuestion[];
}

export interface AssessmentQuestion {
  id: number;
  code: string;
  question_text: string;
  guidance: string;
  required_document: string;
  weight: number;
}
