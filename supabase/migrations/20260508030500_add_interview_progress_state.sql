-- Track the active question and one-follow-up limit for SweatReceipts Ask interviews.

ALTER TABLE public.client_interview_sessions
  ADD COLUMN IF NOT EXISTS current_question_index INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS current_question_followups INTEGER NOT NULL DEFAULT 0;
