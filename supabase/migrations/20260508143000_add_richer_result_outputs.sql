-- Add richer coach-facing result outputs generated after a client interview.

ALTER TABLE public.testimonial_results
  ADD COLUMN IF NOT EXISTS proof_summary JSONB,
  ADD COLUMN IF NOT EXISTS best_usable_lines JSONB,
  ADD COLUMN IF NOT EXISTS suggested_uses JSONB,
  ADD COLUMN IF NOT EXISTS draft_variations JSONB;
