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
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  href: string;
  summary: string;
  icon: string;
  offerings: string[];
  disclaimer?: string;
}

export interface LeadershipMember {
  initials: string;
  name: string;
  role: string;
  bio: string;
  highlights: string[];
  linkedinUrl?: string;
  portfolioUrl?: string;
  email?: string;
}
