-- Persist marketing attribution fields while remaining safe for databases
-- that already contain part of this schema.
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'Enquiry' AND column_name = 'medium') THEN
    ALTER TABLE "Enquiry" ADD COLUMN "medium" TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'Enquiry' AND column_name = 'campaign') THEN
    ALTER TABLE "Enquiry" ADD COLUMN "campaign" TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'Enquiry' AND column_name = 'content') THEN
    ALTER TABLE "Enquiry" ADD COLUMN "content" TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'Enquiry' AND column_name = 'term') THEN
    ALTER TABLE "Enquiry" ADD COLUMN "term" TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'Enquiry' AND column_name = 'landingPage') THEN
    ALTER TABLE "Enquiry" ADD COLUMN "landingPage" TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'Enquiry' AND column_name = 'referrer') THEN
    ALTER TABLE "Enquiry" ADD COLUMN "referrer" TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'Enquiry' AND column_name = 'sessionKey') THEN
    ALTER TABLE "Enquiry" ADD COLUMN "sessionKey" TEXT;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'Consultation' AND column_name = 'source') THEN
    ALTER TABLE "Consultation" ADD COLUMN "source" TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'Consultation' AND column_name = 'medium') THEN
    ALTER TABLE "Consultation" ADD COLUMN "medium" TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'Consultation' AND column_name = 'campaign') THEN
    ALTER TABLE "Consultation" ADD COLUMN "campaign" TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'Consultation' AND column_name = 'content') THEN
    ALTER TABLE "Consultation" ADD COLUMN "content" TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'Consultation' AND column_name = 'term') THEN
    ALTER TABLE "Consultation" ADD COLUMN "term" TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'Consultation' AND column_name = 'landingPage') THEN
    ALTER TABLE "Consultation" ADD COLUMN "landingPage" TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'Consultation' AND column_name = 'referrer') THEN
    ALTER TABLE "Consultation" ADD COLUMN "referrer" TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'Consultation' AND column_name = 'sessionKey') THEN
    ALTER TABLE "Consultation" ADD COLUMN "sessionKey" TEXT;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'Lead' AND column_name = 'medium') THEN
    ALTER TABLE "Lead" ADD COLUMN "medium" TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'Lead' AND column_name = 'campaign') THEN
    ALTER TABLE "Lead" ADD COLUMN "campaign" TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'Lead' AND column_name = 'content') THEN
    ALTER TABLE "Lead" ADD COLUMN "content" TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'Lead' AND column_name = 'term') THEN
    ALTER TABLE "Lead" ADD COLUMN "term" TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'Lead' AND column_name = 'landingPage') THEN
    ALTER TABLE "Lead" ADD COLUMN "landingPage" TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'Lead' AND column_name = 'referrer') THEN
    ALTER TABLE "Lead" ADD COLUMN "referrer" TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'Lead' AND column_name = 'sessionKey') THEN
    ALTER TABLE "Lead" ADD COLUMN "sessionKey" TEXT;
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS "Enquiry_source_campaign_createdAt_idx" ON "Enquiry"("source", "campaign", "createdAt");
CREATE INDEX IF NOT EXISTS "Consultation_source_campaign_createdAt_idx" ON "Consultation"("source", "campaign", "createdAt");
CREATE INDEX IF NOT EXISTS "Lead_source_campaign_createdAt_idx" ON "Lead"("source", "campaign", "createdAt");
