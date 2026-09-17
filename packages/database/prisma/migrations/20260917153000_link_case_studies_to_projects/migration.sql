-- Add project linkage to public content/case studies.
ALTER TABLE "Content" ADD COLUMN "projectId" TEXT;

CREATE INDEX "Content_projectId_idx" ON "Content"("projectId");

ALTER TABLE "Content"
  ADD CONSTRAINT "Content_projectId_fkey"
  FOREIGN KEY ("projectId") REFERENCES "Project"("id")
  ON DELETE SET NULL ON UPDATE CASCADE;
