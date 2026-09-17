CREATE TABLE "Service" (
  "id" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "number" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "shortTitle" TEXT NOT NULL,
  "summary" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "capabilities" JSONB NOT NULL,
  "active" BOOLEAN NOT NULL DEFAULT true,
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Service_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Service_slug_key" ON "Service"("slug");
CREATE UNIQUE INDEX "Service_number_key" ON "Service"("number");
CREATE INDEX "Service_active_sortOrder_idx" ON "Service"("active", "sortOrder");

CREATE TABLE "Industry" (
  "id" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "summary" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "focus" JSONB NOT NULL,
  "active" BOOLEAN NOT NULL DEFAULT true,
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Industry_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Industry_slug_key" ON "Industry"("slug");
CREATE INDEX "Industry_active_sortOrder_idx" ON "Industry"("active", "sortOrder");

CREATE TABLE "ServiceIndustry" (
  "serviceId" TEXT NOT NULL,
  "industryId" TEXT NOT NULL,
  CONSTRAINT "ServiceIndustry_pkey" PRIMARY KEY ("serviceId", "industryId")
);

CREATE INDEX "ServiceIndustry_industryId_serviceId_idx" ON "ServiceIndustry"("industryId", "serviceId");
ALTER TABLE "ServiceIndustry" ADD CONSTRAINT "ServiceIndustry_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "Service"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ServiceIndustry" ADD CONSTRAINT "ServiceIndustry_industryId_fkey" FOREIGN KEY ("industryId") REFERENCES "Industry"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "ProjectService" (
  "projectId" TEXT NOT NULL,
  "serviceId" TEXT NOT NULL,
  CONSTRAINT "ProjectService_pkey" PRIMARY KEY ("projectId", "serviceId")
);

CREATE INDEX "ProjectService_serviceId_projectId_idx" ON "ProjectService"("serviceId", "projectId");
ALTER TABLE "ProjectService" ADD CONSTRAINT "ProjectService_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ProjectService" ADD CONSTRAINT "ProjectService_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "Service"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "ProjectIndustry" (
  "projectId" TEXT NOT NULL,
  "industryId" TEXT NOT NULL,
  CONSTRAINT "ProjectIndustry_pkey" PRIMARY KEY ("projectId", "industryId")
);

CREATE INDEX "ProjectIndustry_industryId_projectId_idx" ON "ProjectIndustry"("industryId", "projectId");
ALTER TABLE "ProjectIndustry" ADD CONSTRAINT "ProjectIndustry_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ProjectIndustry" ADD CONSTRAINT "ProjectIndustry_industryId_fkey" FOREIGN KEY ("industryId") REFERENCES "Industry"("id") ON DELETE CASCADE ON UPDATE CASCADE;
