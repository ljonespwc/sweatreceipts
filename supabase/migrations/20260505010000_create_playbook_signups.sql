CREATE TABLE IF NOT EXISTS public.playbook_signups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL,
  client_count TEXT NOT NULL,
  testimonial_destinations TEXT[] NOT NULL DEFAULT '{}',
  testimonial_pain TEXT NOT NULL,
  pricing_signal TEXT NOT NULL,
  source_path TEXT,
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_playbook_signups_email
  ON public.playbook_signups(email);

CREATE INDEX IF NOT EXISTS idx_playbook_signups_created_at
  ON public.playbook_signups(created_at DESC);

ALTER TABLE public.playbook_signups ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can insert playbook signups" ON public.playbook_signups;
CREATE POLICY "Public can insert playbook signups"
  ON public.playbook_signups
  FOR INSERT
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admin can read playbook signups" ON public.playbook_signups;
CREATE POLICY "Admin can read playbook signups"
  ON public.playbook_signups
  FOR SELECT
  USING (
    auth.uid() IS NOT NULL
    AND auth.jwt()->>'email' IN ('lance.jones@precisionnutrition.com', 'lancecj@gmail.com')
  );

DROP POLICY IF EXISTS "Admin can update playbook signups" ON public.playbook_signups;
CREATE POLICY "Admin can update playbook signups"
  ON public.playbook_signups
  FOR UPDATE
  USING (
    auth.uid() IS NOT NULL
    AND auth.jwt()->>'email' IN ('lance.jones@precisionnutrition.com', 'lancecj@gmail.com')
  );

DROP POLICY IF EXISTS "Admin can delete playbook signups" ON public.playbook_signups;
CREATE POLICY "Admin can delete playbook signups"
  ON public.playbook_signups
  FOR DELETE
  USING (
    auth.uid() IS NOT NULL
    AND auth.jwt()->>'email' IN ('lance.jones@precisionnutrition.com', 'lancecj@gmail.com')
  );

GRANT INSERT ON public.playbook_signups TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.playbook_signups TO authenticated;
