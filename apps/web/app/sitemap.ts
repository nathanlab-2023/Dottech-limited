import type { MetadataRoute } from 'next';
import { getPublishedCaseStudies } from '../lib/case-studies';
import { getPublishedIndustries, getPublishedServices } from '../lib/catalogue';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dottechlimited.com';
const API_URL = process.env.API_URL ?? 'http://api:4000';

async function getPublishedContent(type: string) {
  try {
    const response = await fetch(`${API_URL}/v1/content/published?type=${encodeURIComponent(type)}&limit=20`, { next: { revalidate: 300 } });
    if (!response.ok) return [] as { slug: string; updatedAt?: string; publishedAt?: string }[];
    const payload = await response.json() as { items?: unknown };
    if (!Array.isArray(payload.items)) return [];
    return payload.items.filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object').map((item) => ({ slug: String(item.slug ?? ''), updatedAt: typeof item.updatedAt === 'string' ? item.updatedAt : undefined, publishedAt: typeof item.publishedAt === 'string' ? item.publishedAt : undefined })).filter((item) => item.slug);
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, industries, caseStudies, articles, news] = await Promise.all([
    getPublishedServices().catch(() => []),
    getPublishedIndustries().catch(() => []),
    getPublishedCaseStudies(),
    getPublishedContent('ARTICLE'),
    getPublishedContent('NEWS'),
  ]);
  const staticRoutes = ['', '/services', '/industries', '/projects', '/testimonials', '/request-a-consultation'];
  const now = new Date();
  return [
    ...staticRoutes.map((path) => ({ url: `${SITE_URL}${path}`, lastModified: now })),
    ...services.map((service) => ({ url: `${SITE_URL}/services/${service.slug}`, lastModified: now })),
    ...industries.map((industry) => ({ url: `${SITE_URL}/industries/${industry.slug}`, lastModified: now })),
    ...caseStudies.map((study) => ({ url: `${SITE_URL}/projects/${study.slug}`, lastModified: study.publishedAt ? new Date(study.publishedAt) : now })),
    ...articles.map((article) => ({ url: `${SITE_URL}/articles/${article.slug}`, lastModified: article.updatedAt ? new Date(article.updatedAt) : article.publishedAt ? new Date(article.publishedAt) : now })),
    ...news.map((item) => ({ url: `${SITE_URL}/news/${item.slug}`, lastModified: item.updatedAt ? new Date(item.updatedAt) : item.publishedAt ? new Date(item.publishedAt) : now })),
  ];
}
