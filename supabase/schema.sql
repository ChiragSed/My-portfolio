-- ============================================================================
-- Chirag Sedhai Portfolio — Supabase PostgreSQL Schema & RLS Policies
-- Run this script in the Supabase SQL Editor before running supabase/seed.sql.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. Profile Table (Single-row site & bio configuration)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profile (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  headline text NOT NULL,
  subheadline text,
  bio text NOT NULL,
  availability_status boolean NOT NULL DEFAULT true,
  availability_text text NOT NULL DEFAULT 'Available for opportunities',
  location text NOT NULL DEFAULT 'Kathmandu, Nepal',
  resume_url text,
  github_url text,
  linkedin_url text,
  twitter_url text,
  email text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS on_profile_updated ON public.profile;
CREATE TRIGGER on_profile_updated
  BEFORE UPDATE ON public.profile
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- ----------------------------------------------------------------------------
-- 2. Experiences Table (Work history, internships, & academic timeline)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.experiences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  role text NOT NULL,
  company text NOT NULL,
  company_logo_url text,
  location text,
  employment_type text NOT NULL DEFAULT 'Full-time',
  start_date text NOT NULL,
  end_date text,
  description text[] NOT NULL DEFAULT '{}',
  tech_tags text[] NOT NULL DEFAULT '{}',
  display_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ----------------------------------------------------------------------------
-- 3. Skills Table
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  icon_name text NOT NULL DEFAULT 'Code2',
  is_featured boolean NOT NULL DEFAULT false,
  display_order int NOT NULL DEFAULT 0
);

-- ----------------------------------------------------------------------------
-- 4. Projects Table
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  short_description text NOT NULL,
  full_details text NOT NULL DEFAULT '',
  thumbnail_url text,
  live_url text,
  github_url text,
  category text NOT NULL,
  tech_stack text[] NOT NULL DEFAULT '{}',
  featured boolean NOT NULL DEFAULT false,
  display_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ----------------------------------------------------------------------------
-- 5. Messages Table (Contact form inbox)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name text NOT NULL,
  sender_email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  is_read boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Helpful indexes for ordered queries
CREATE INDEX IF NOT EXISTS idx_experiences_order ON public.experiences (display_order ASC);
CREATE INDEX IF NOT EXISTS idx_skills_order ON public.skills (display_order ASC);
CREATE INDEX IF NOT EXISTS idx_projects_order ON public.projects (display_order ASC);
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON public.messages (created_at DESC);

-- ----------------------------------------------------------------------------
-- 6. Row Level Security (RLS)
-- ----------------------------------------------------------------------------
ALTER TABLE public.profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

-- Public read access for portfolio content
DROP POLICY IF EXISTS "Public can read profile" ON public.profile;
CREATE POLICY "Public can read profile"
  ON public.profile FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Public can read experiences" ON public.experiences;
CREATE POLICY "Public can read experiences"
  ON public.experiences FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Public can read skills" ON public.skills;
CREATE POLICY "Public can read skills"
  ON public.skills FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Public can read projects" ON public.projects;
CREATE POLICY "Public can read projects"
  ON public.projects FOR SELECT
  USING (true);

-- Public insert access for visitor contact form
DROP POLICY IF EXISTS "Public can submit contact messages" ON public.messages;
CREATE POLICY "Public can submit contact messages"
  ON public.messages FOR INSERT
  WITH CHECK (true);

-- Full authenticated admin access across all tables
DROP POLICY IF EXISTS "Authenticated users have full access to profile" ON public.profile;
CREATE POLICY "Authenticated users have full access to profile"
  ON public.profile FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Authenticated users have full access to experiences" ON public.experiences;
CREATE POLICY "Authenticated users have full access to experiences"
  ON public.experiences FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Authenticated users have full access to skills" ON public.skills;
CREATE POLICY "Authenticated users have full access to skills"
  ON public.skills FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Authenticated users have full access to projects" ON public.projects;
CREATE POLICY "Authenticated users have full access to projects"
  ON public.projects FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Authenticated users have full access to messages" ON public.messages;
CREATE POLICY "Authenticated users have full access to messages"
  ON public.messages FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- ----------------------------------------------------------------------------
-- 7. Storage Bucket & Policies (portfolio-assets)
-- ----------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public)
VALUES ('portfolio-assets', 'portfolio-assets', true)
ON CONFLICT (id) DO UPDATE SET public = true;

DROP POLICY IF EXISTS "Public can view portfolio assets" ON storage.objects;
CREATE POLICY "Public can view portfolio assets"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'portfolio-assets');

DROP POLICY IF EXISTS "Authenticated users can upload portfolio assets" ON storage.objects;
CREATE POLICY "Authenticated users can upload portfolio assets"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'portfolio-assets' AND auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Authenticated users can update portfolio assets" ON storage.objects;
CREATE POLICY "Authenticated users can update portfolio assets"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'portfolio-assets' AND auth.role() = 'authenticated')
  WITH CHECK (bucket_id = 'portfolio-assets' AND auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Authenticated users can delete portfolio assets" ON storage.objects;
CREATE POLICY "Authenticated users can delete portfolio assets"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'portfolio-assets' AND auth.role() = 'authenticated');
