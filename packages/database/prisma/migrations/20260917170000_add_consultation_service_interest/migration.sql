-- Preserve existing consultations while recording the selected service area.
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'Consultation' AND column_name = 'serviceInterest') THEN
    ALTER TABLE "Consultation" ADD COLUMN "serviceInterest" TEXT NOT NULL DEFAULT 'Not specified';
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS "Consultation_serviceInterest_createdAt_idx" ON "Consultation"("serviceInterest", "createdAt");
