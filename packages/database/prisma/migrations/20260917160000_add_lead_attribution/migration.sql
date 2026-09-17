ALTER TABLE "Enquiry"
  ADD COLUMN "medium" TEXT,
  ADD COLUMN "campaign" TEXT,
  ADD COLUMN "content" TEXT,
  ADD COLUMN "term" TEXT,
  ADD COLUMN "landingPage" TEXT,
  ADD COLUMN "referrer" TEXT,
  ADD COLUMN "sessionKey" TEXT;

ALTER TABLE "Consultation"
  ADD COLUMN "source" TEXT,
  ADD COLUMN "medium" TEXT,
  ADD COLUMN "campaign" TEXT,
  ADD COLUMN "content" TEXT,
  ADD COLUMN "term" TEXT,
  ADD COLUMN "landingPage" TEXT,
  ADD COLUMN "referrer" TEXT,
  ADD COLUMN "sessionKey" TEXT;

ALTER TABLE "Lead"
  ADD COLUMN "medium" TEXT,
  ADD COLUMN "campaign" TEXT,
  ADD COLUMN "content" TEXT,
  ADD COLUMN "term" TEXT,
  ADD COLUMN "landingPage" TEXT,
  ADD COLUMN "referrer" TEXT,
  ADD COLUMN "sessionKey" TEXT;

CREATE INDEX "Enquiry_source_campaign_createdAt_idx" ON "Enquiry"("source", "campaign", "createdAt");
CREATE INDEX "Consultation_source_campaign_createdAt_idx" ON "Consultation"("source", "campaign", "createdAt");
CREATE INDEX "Lead_source_campaign_createdAt_idx" ON "Lead"("source", "campaign", "createdAt");
