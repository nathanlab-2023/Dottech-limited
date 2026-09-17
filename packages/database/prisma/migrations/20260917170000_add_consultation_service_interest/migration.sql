-- Preserve existing consultations while recording the service area selected in the consultation form.
ALTER TABLE "Consultation" ADD COLUMN "serviceInterest" TEXT NOT NULL DEFAULT 'Not specified';

CREATE INDEX "Consultation_serviceInterest_createdAt_idx" ON "Consultation"("serviceInterest", "createdAt");
