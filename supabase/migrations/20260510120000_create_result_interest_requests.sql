-- Record coach interest in turning a completed story into more SweatReceipts proof.

CREATE TABLE IF NOT EXISTS public.result_interest_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  testimonial_request_id UUID NOT NULL UNIQUE REFERENCES public.testimonial_requests(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_result_interest_requests_request_id
  ON public.result_interest_requests(testimonial_request_id);

ALTER TABLE public.result_interest_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Accepted coaches can read their result interest requests"
  ON public.result_interest_requests;
CREATE POLICY "Accepted coaches can read their result interest requests"
  ON public.result_interest_requests
  FOR SELECT
  USING (
    auth.uid() IS NOT NULL
    AND EXISTS (
      SELECT 1
      FROM public.testimonial_requests
      JOIN public.coaches ON coaches.id = testimonial_requests.coach_id
      WHERE testimonial_requests.id = result_interest_requests.testimonial_request_id
        AND lower(coaches.email) = lower(auth.jwt()->>'email')
        AND coaches.access_status = 'accepted'
    )
  );

GRANT SELECT ON public.result_interest_requests TO authenticated;
