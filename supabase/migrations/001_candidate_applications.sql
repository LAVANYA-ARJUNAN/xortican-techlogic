-- Xortican Technologies: Candidate Recruitment Application Schema
-- Separate from Project Enquiry workflows.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.candidate_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  job_role TEXT NOT NULL,
  candidate_type TEXT NOT NULL CHECK (candidate_type IN ('Fresher', 'Experienced')),

  -- Fresher-specific nullable columns
  qualification TEXT,
  degree_course TEXT,
  college TEXT,
  graduation_year TEXT,
  projects TEXT,
  internship_experience TEXT,

  -- Shared technical skills
  skills TEXT NOT NULL,

  -- Experienced-specific nullable columns
  total_experience TEXT,
  current_company TEXT,
  current_designation TEXT,
  previous_experience TEXT,
  current_ctc TEXT,
  expected_ctc TEXT,
  notice_period TEXT,
  last_working_date DATE,

  -- Private resume storage reference (never public URL or inline file blob)
  resume_storage_ref TEXT NOT NULL,
  resume_file_name TEXT NOT NULL,
  resume_mime_type TEXT NOT NULL,
  resume_file_size INTEGER NOT NULL CHECK (resume_file_size > 0 AND resume_file_size <= 5242880),

  -- Optional profile & context
  linkedin_url TEXT,
  portfolio_url TEXT,
  additional_info TEXT,

  -- Workflow tracking
  application_status TEXT NOT NULL DEFAULT 'New',
  application_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  client_ip TEXT
);

CREATE INDEX IF NOT EXISTS idx_candidate_applications_email_role_date
  ON public.candidate_applications (LOWER(email), LOWER(job_role), application_date DESC);

CREATE INDEX IF NOT EXISTS idx_candidate_applications_status_date
  ON public.candidate_applications (application_status, application_date DESC);

-- Restrict direct browser/anon access; only backend service-role endpoints read/write
ALTER TABLE public.candidate_applications ENABLE ROW LEVEL SECURITY;

-- Private Storage bucket for candidate resumes (public = false)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'candidate-resumes',
  'candidate-resumes',
  FALSE,
  5242880,
  ARRAY[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
)
ON CONFLICT (id) DO UPDATE
SET
  public = FALSE,
  file_size_limit = 5242880,
  allowed_mime_types = ARRAY[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ];
