export interface Profile {
  id: string;
  full_name: string;
  headline: string;
  subheadline: string | null;
  bio: string;
  availability_status: boolean;
  availability_text: string;
  location: string;
  resume_url: string | null;
  github_url: string | null;
  linkedin_url: string | null;
  twitter_url: string | null;
  email: string;
  updated_at: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  company_logo_url: string | null;
  location: string | null;
  employment_type: string;
  start_date: string;
  end_date: string | null;
  description: string[];
  tech_tags: string[];
  display_order: number;
  created_at?: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  icon_name: string;
  is_featured: boolean;
  display_order: number;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  full_details: string;
  thumbnail_url: string | null;
  live_url: string | null;
  github_url: string | null;
  category: string;
  tech_stack: string[];
  featured: boolean;
  display_order: number;
  created_at?: string;
}

export interface ContactMessage {
  id: string;
  sender_name: string;
  sender_email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface PortfolioData {
  profile: Profile;
  experiences: Experience[];
  skills: Skill[];
  projects: Project[];
  isFallback: boolean;
}
