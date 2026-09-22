ALTER TABLE public.fee_payment_submissions
  ADD COLUMN IF NOT EXISTS storage_provider varchar(32) NOT NULL DEFAULT 'filesystem',
  ADD COLUMN IF NOT EXISTS storage_key text;

UPDATE public.fee_payment_submissions
SET storage_key = screenshot_storage_path
WHERE storage_key IS NULL;

ALTER TABLE public.fee_payment_submissions
  ALTER COLUMN storage_key SET NOT NULL;

DO $$
BEGIN
  ALTER TABLE public.fee_payment_submissions
    ADD CONSTRAINT fee_payment_submissions_storage_provider_check
    CHECK (storage_provider IN ('filesystem', 's3', 'r2'));
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

CREATE UNIQUE INDEX IF NOT EXISTS fee_payment_submission_storage_key_uidx
  ON public.fee_payment_submissions(storage_provider, storage_key);
