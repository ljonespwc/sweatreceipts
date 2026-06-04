ALTER TABLE public.testimonial_requests
ADD COLUMN IF NOT EXISTS archived_at TIMESTAMPTZ;
