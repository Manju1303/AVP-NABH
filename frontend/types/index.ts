export interface PublicSettings {
  business_name: string;
  brand_name: string;
  tagline: string;
  primary_phone: string;
  whatsapp_number: string;
  contact_email: string;
  office_address: string;
}

export interface ServiceDivision {
  number: string;
  slug: string;
  category: "Healthcare Consulting" | "Hospital Support" | "Technology & Growth" | "Specialist Network";
  title: string;
  shortTitle: string;
  href: string;
  headline?: string;
  summary: string;
  icon: string;
  offerings: string[];
  disclaimer?: string;
}

export interface LeadershipMember {
  initials: string;
  name: string;
  role: string;
  focus: string;
  highlights: string[];
  linkedinUrl?: string;
  portfolioUrl?: string;
  email?: string;
}

export interface EngagementScope {
  title: string;
  category: string;
  description: string;
  deliverables: string[];
}
