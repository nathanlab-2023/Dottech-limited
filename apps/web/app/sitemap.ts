import type { MetadataRoute } from 'next';
import { getPublishedCaseStudies } from '../lib/case-studies';
import { getPublishedIndustries, getPublishedServices } from '../lib/catalogue';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dottechlimited.com';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, industries, caseStudies] = await Promise.all([
    getPublishedServices().catch(() => []),
    getPublishedIndustries().catch(() => []),
    getPublishedCaseStudies(),
  ]);
  const staticRoutes = ['', '/services', '/industries', '/projects', '/testimonials', '/request-a-consultation'];
  const now = new Date();
  return [
    ...staticRoutes.map((path) => ({ url: `${SITE_URL}${path}`, lastModified: now })),
    ...services.map((service) => ({ url: `${SITE_URL}/services/${service.slug}`, lastModified: now })),
    ...industries.map((industry) => ({ url: `${SITE_URL}/industries/${industry.slug}`, lastModified: now })),
    ...caseStudies.map((study) => ({ url: `${SITE_URL}/projects/${study.slug}`, lastModified: study.publishedAt ? new Date(study.publishedAt) : now })),
  ];
}
