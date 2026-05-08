-- Remove result fields that duplicate the full transcript and are no longer
-- generated or displayed on the coach result page.

ALTER TABLE public.testimonial_results
  DROP COLUMN IF EXISTS raw_answers,
  DROP COLUMN IF EXISTS notable_quotes;
