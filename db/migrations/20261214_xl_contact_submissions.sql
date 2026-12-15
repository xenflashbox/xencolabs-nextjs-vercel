-- Contact form submissions and the SMS consent record for A2P 10DLC.
-- Database: neondb on the Neon project xencolabs-shared-db. Run as neondb_owner.
-- The site connects as the scoped role xlfe_app (vault xencolabs-fe-site: DATABASE_URL_XLFE_APP).
--
-- Every row is a consent record: it stores exactly what the person saw (the disclosure text
-- and its version), what they checked, and when, where and from which client they did it.
-- Rows are never updated to grant consent; an opt-out is recorded in sms_opted_out_at.

CREATE TABLE IF NOT EXISTS public.xl_contact_submissions (
  id                          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at                  TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  first_name                  TEXT NOT NULL,
  last_name                   TEXT NOT NULL,
  email                       TEXT NOT NULL,
  email_normalized            TEXT NOT NULL,
  phone_e164                  TEXT NOT NULL,
  phone_as_entered            TEXT NOT NULL,
  message                     TEXT,

  sms_transactional_consent   BOOLEAN NOT NULL,
  sms_marketing_consent       BOOLEAN NOT NULL,
  consent_version             TEXT NOT NULL,
  transactional_consent_text  TEXT NOT NULL,
  marketing_consent_text      TEXT NOT NULL,
  sms_opted_out_at            TIMESTAMPTZ,

  page_url                    TEXT NOT NULL,
  ip_address                  TEXT,
  user_agent                  TEXT,
  form_verified               BOOLEAN NOT NULL DEFAULT FALSE,
  status                      TEXT NOT NULL DEFAULT 'new'
);

CREATE INDEX IF NOT EXISTS xl_contact_submissions_phone_idx ON public.xl_contact_submissions (phone_e164, created_at DESC);
CREATE INDEX IF NOT EXISTS xl_contact_submissions_email_idx ON public.xl_contact_submissions (email_normalized, created_at DESC);

GRANT SELECT, INSERT, UPDATE ON public.xl_contact_submissions TO xlfe_app;

-- 2026-12-14.2: separate Terms & Conditions / Privacy Policy agreement checkbox (Twilio web-form example).
ALTER TABLE public.xl_contact_submissions ADD COLUMN IF NOT EXISTS terms_accepted BOOLEAN NOT NULL DEFAULT FALSE;

-- HighLevel (GHL) sync status per record: contact id on success, error text on failure.
ALTER TABLE public.xl_contact_submissions ADD COLUMN IF NOT EXISTS ghl_contact_id TEXT;
ALTER TABLE public.xl_contact_submissions ADD COLUMN IF NOT EXISTS ghl_synced_at TIMESTAMPTZ;
ALTER TABLE public.xl_contact_submissions ADD COLUMN IF NOT EXISTS ghl_sync_error TEXT;
