ALTER TABLE public.playbook_signups
  RENAME TO first100_applications;

ALTER INDEX IF EXISTS idx_playbook_signups_email
  RENAME TO idx_first100_applications_email;

ALTER INDEX IF EXISTS idx_playbook_signups_created_at
  RENAME TO idx_first100_applications_created_at;
