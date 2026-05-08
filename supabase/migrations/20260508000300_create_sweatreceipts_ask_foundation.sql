-- Foundation tables for the v1 SweatReceipts Ask flow.

CREATE TABLE IF NOT EXISTS public.coaches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  name TEXT,
  business_name TEXT,
  access_status TEXT NOT NULL DEFAULT 'accepted' CHECK (access_status IN ('accepted', 'revoked')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.testimonial_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  coach_id UUID NOT NULL REFERENCES public.coaches(id) ON DELETE CASCADE,
  client_token TEXT NOT NULL UNIQUE,
  result_token TEXT UNIQUE,
  proof_job TEXT NOT NULL,
  selected_questions JSONB NOT NULL,
  coach_name TEXT NOT NULL,
  coach_business_name TEXT,
  client_first_name TEXT NOT NULL,
  result_or_win TEXT NOT NULL,
  intro_note TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'in_progress', 'completed')),
  client_consent_acknowledged_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS public.client_interview_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  testimonial_request_id UUID NOT NULL REFERENCES public.testimonial_requests(id) ON DELETE CASCADE,
  session_id TEXT NOT NULL UNIQUE,
  client_first_name TEXT,
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ended_at TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'abandoned')),
  completion_reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.client_interview_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id TEXT NOT NULL REFERENCES public.client_interview_sessions(session_id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  sequence INTEGER NOT NULL,
  CONSTRAINT client_interview_messages_session_sequence_unique UNIQUE (session_id, sequence)
);

CREATE TABLE IF NOT EXISTS public.testimonial_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  testimonial_request_id UUID NOT NULL UNIQUE REFERENCES public.testimonial_requests(id) ON DELETE CASCADE,
  raw_answers JSONB NOT NULL,
  polished_draft TEXT,
  notable_quotes JSONB,
  missing_context JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_coaches_email ON public.coaches(email);
CREATE INDEX IF NOT EXISTS idx_testimonial_requests_coach_id ON public.testimonial_requests(coach_id);
CREATE INDEX IF NOT EXISTS idx_testimonial_requests_client_token ON public.testimonial_requests(client_token);
CREATE INDEX IF NOT EXISTS idx_testimonial_requests_result_token ON public.testimonial_requests(result_token);
CREATE INDEX IF NOT EXISTS idx_testimonial_requests_status ON public.testimonial_requests(status);
CREATE INDEX IF NOT EXISTS idx_client_interview_sessions_request_id ON public.client_interview_sessions(testimonial_request_id);
CREATE INDEX IF NOT EXISTS idx_client_interview_messages_session_sequence ON public.client_interview_messages(session_id, sequence);
CREATE INDEX IF NOT EXISTS idx_testimonial_results_request_id ON public.testimonial_results(testimonial_request_id);

ALTER TABLE public.coaches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonial_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.client_interview_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.client_interview_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonial_results ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP POLICY IF EXISTS "Accepted coaches can read their coach row" ON public.coaches;
CREATE POLICY "Accepted coaches can read their coach row"
  ON public.coaches
  FOR SELECT
  USING (
    auth.uid() IS NOT NULL
    AND lower(email) = lower(auth.jwt()->>'email')
    AND access_status = 'accepted'
  );

DROP POLICY IF EXISTS "Accepted coaches can read their testimonial requests" ON public.testimonial_requests;
CREATE POLICY "Accepted coaches can read their testimonial requests"
  ON public.testimonial_requests
  FOR SELECT
  USING (
    auth.uid() IS NOT NULL
    AND EXISTS (
      SELECT 1
      FROM public.coaches
      WHERE coaches.id = testimonial_requests.coach_id
        AND lower(coaches.email) = lower(auth.jwt()->>'email')
        AND coaches.access_status = 'accepted'
    )
  );

DROP POLICY IF EXISTS "Accepted coaches can create testimonial requests" ON public.testimonial_requests;
CREATE POLICY "Accepted coaches can create testimonial requests"
  ON public.testimonial_requests
  FOR INSERT
  WITH CHECK (
    auth.uid() IS NOT NULL
    AND EXISTS (
      SELECT 1
      FROM public.coaches
      WHERE coaches.id = testimonial_requests.coach_id
        AND lower(coaches.email) = lower(auth.jwt()->>'email')
        AND coaches.access_status = 'accepted'
    )
  );

DROP POLICY IF EXISTS "Accepted coaches can update their testimonial requests" ON public.testimonial_requests;
CREATE POLICY "Accepted coaches can update their testimonial requests"
  ON public.testimonial_requests
  FOR UPDATE
  USING (
    auth.uid() IS NOT NULL
    AND EXISTS (
      SELECT 1
      FROM public.coaches
      WHERE coaches.id = testimonial_requests.coach_id
        AND lower(coaches.email) = lower(auth.jwt()->>'email')
        AND coaches.access_status = 'accepted'
    )
  )
  WITH CHECK (
    auth.uid() IS NOT NULL
    AND EXISTS (
      SELECT 1
      FROM public.coaches
      WHERE coaches.id = testimonial_requests.coach_id
        AND lower(coaches.email) = lower(auth.jwt()->>'email')
        AND coaches.access_status = 'accepted'
    )
  );

DROP POLICY IF EXISTS "Accepted coaches can read their interview sessions" ON public.client_interview_sessions;
CREATE POLICY "Accepted coaches can read their interview sessions"
  ON public.client_interview_sessions
  FOR SELECT
  USING (
    auth.uid() IS NOT NULL
    AND EXISTS (
      SELECT 1
      FROM public.testimonial_requests
      JOIN public.coaches ON coaches.id = testimonial_requests.coach_id
      WHERE testimonial_requests.id = client_interview_sessions.testimonial_request_id
        AND lower(coaches.email) = lower(auth.jwt()->>'email')
        AND coaches.access_status = 'accepted'
    )
  );

DROP POLICY IF EXISTS "Accepted coaches can read their interview messages" ON public.client_interview_messages;
CREATE POLICY "Accepted coaches can read their interview messages"
  ON public.client_interview_messages
  FOR SELECT
  USING (
    auth.uid() IS NOT NULL
    AND EXISTS (
      SELECT 1
      FROM public.client_interview_sessions
      JOIN public.testimonial_requests ON testimonial_requests.id = client_interview_sessions.testimonial_request_id
      JOIN public.coaches ON coaches.id = testimonial_requests.coach_id
      WHERE client_interview_sessions.session_id = client_interview_messages.session_id
        AND lower(coaches.email) = lower(auth.jwt()->>'email')
        AND coaches.access_status = 'accepted'
    )
  );

DROP POLICY IF EXISTS "Accepted coaches can read their testimonial results" ON public.testimonial_results;
CREATE POLICY "Accepted coaches can read their testimonial results"
  ON public.testimonial_results
  FOR SELECT
  USING (
    auth.uid() IS NOT NULL
    AND EXISTS (
      SELECT 1
      FROM public.testimonial_requests
      JOIN public.coaches ON coaches.id = testimonial_requests.coach_id
      WHERE testimonial_requests.id = testimonial_results.testimonial_request_id
        AND lower(coaches.email) = lower(auth.jwt()->>'email')
        AND coaches.access_status = 'accepted'
    )
  );

DROP TRIGGER IF EXISTS update_coaches_updated_at ON public.coaches;
CREATE TRIGGER update_coaches_updated_at
  BEFORE UPDATE ON public.coaches
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_testimonial_requests_updated_at ON public.testimonial_requests;
CREATE TRIGGER update_testimonial_requests_updated_at
  BEFORE UPDATE ON public.testimonial_requests
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_testimonial_results_updated_at ON public.testimonial_results;
CREATE TRIGGER update_testimonial_results_updated_at
  BEFORE UPDATE ON public.testimonial_results
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

GRANT SELECT ON public.coaches TO authenticated;
GRANT SELECT, INSERT, UPDATE ON public.testimonial_requests TO authenticated;
GRANT SELECT ON public.client_interview_sessions TO authenticated;
GRANT SELECT ON public.client_interview_messages TO authenticated;
GRANT SELECT ON public.testimonial_results TO authenticated;
