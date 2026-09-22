ALTER TABLE public.fee_configs
  ALTER COLUMN created_at SET DEFAULT now();

ALTER TABLE public.fee_ledger_entries
  ALTER COLUMN occurred_at SET DEFAULT now(),
  ALTER COLUMN created_at SET DEFAULT now();

DO $$
BEGIN
  ALTER TABLE public.fee_configs
    ADD CONSTRAINT fee_configs_fee_category_check
    CHECK (fee_category IN ('ACADEMIC', 'NON_ACADEMIC'));
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public.fee_structures
    ADD CONSTRAINT fee_structures_fee_category_check
    CHECK (fee_category IN ('ACADEMIC', 'NON_ACADEMIC'));
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public.fee_payments
    ADD CONSTRAINT fee_payments_fee_category_check
    CHECK (fee_category IN ('ACADEMIC', 'NON_ACADEMIC'));
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public.fee_receipts
    ADD CONSTRAINT fee_receipts_fee_category_check
    CHECK (fee_category IN ('ACADEMIC', 'NON_ACADEMIC'));
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public.fee_ledger_entries
    ADD CONSTRAINT fee_ledger_entries_fee_category_check
    CHECK (fee_category IN ('ACADEMIC', 'NON_ACADEMIC'));
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public.fee_ledger_entries
    ADD CONSTRAINT fee_ledger_entries_entry_type_check
    CHECK (entry_type IN (
      'CHARGE',
      'PAYMENT',
      'STATUS_ADJUSTMENT',
      'OPENING_BALANCE',
      'PRIOR_CREDIT'
    ));
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public.fee_payment_submissions
    ADD CONSTRAINT fee_payment_submissions_fee_category_check
    CHECK (fee_category IN ('ACADEMIC', 'NON_ACADEMIC'));
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public.fee_payment_submissions
    ADD CONSTRAINT fee_payment_submissions_status_check
    CHECK (status IN ('pending', 'confirmed', 'rejected', 'cancelled'));
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public.fee_payment_submissions
    ADD CONSTRAINT fee_payment_submissions_sha256_check
    CHECK (screenshot_sha256 ~ '^[a-f0-9]{64}$');
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

CREATE UNIQUE INDEX IF NOT EXISTS fee_payment_submission_utr_uidx
  ON public.fee_payment_submissions(organization_id, branch_id, upi_transaction_id);

CREATE UNIQUE INDEX IF NOT EXISTS fee_payment_submission_hash_uidx
  ON public.fee_payment_submissions(organization_id, branch_id, screenshot_sha256);

CREATE UNIQUE INDEX IF NOT EXISTS fee_payment_submission_path_uidx
  ON public.fee_payment_submissions(screenshot_storage_path);

CREATE OR REPLACE FUNCTION public.prevent_fee_ledger_entries_mutation()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  RAISE EXCEPTION 'fee_ledger_entries is append-only';
END;
$$;

DROP TRIGGER IF EXISTS prevent_fee_ledger_entries_update ON public.fee_ledger_entries;
CREATE TRIGGER prevent_fee_ledger_entries_update
  BEFORE UPDATE ON public.fee_ledger_entries
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_fee_ledger_entries_mutation();

DROP TRIGGER IF EXISTS prevent_fee_ledger_entries_delete ON public.fee_ledger_entries;
CREATE TRIGGER prevent_fee_ledger_entries_delete
  BEFORE DELETE ON public.fee_ledger_entries
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_fee_ledger_entries_mutation();
