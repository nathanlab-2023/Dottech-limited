const API_URL = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

export type PublicCaseStudy = {
  id: string;
  title: string;
  slug: string;
  body: Record<string, unknown>;
  publishedAt?: string | null;
  project?: {
    id: string;
    name: string;
    organization?: { name: string } | null;
    services: { service: { slug: string; title: string } }[];
    industries: { industry: { slug: string; title: string } }[];
  } | null;
};

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};
}

function normalize(value: Record<string, unknown>): PublicCaseStudy {
  const projectValue = asRecord(value.project);
  const organizationValue = asRecord(projectValue.organization);
  const services = Array.isArray(projectValue.services) ? projectValue.services : [];
  const industries = Array.isArray(projectValue.industries) ? projectValue.industries : [];
  return {
    id: String(value.id ?? ''),
    title: String(value.title ?? ''),
    slug: String(value.slug ?? ''),
    body: asRecord(value.body),
    publishedAt: typeof value.publishedAt === 'string' ? value.publishedAt : null,
    project: projectValue.id ? {
      id: String(projectValue.id),
      name: String(projectValue.name ?? ''),
      organization: organizationValue.name ? { name: String(organizationValue.name) } : null,
      services: services.map((item) => ({ service: asRecord(asRecord(item).service) })).filter((item) => item.service.slug).map((item) => ({ service: { slug: String(item.service.slug), title: String(item.service.title ?? '') } })),
      industries: industries.map((item) => ({ industry: asRecord(asRecord(item).industry) })).filter((item) => item.industry.slug).map((item) => ({ industry: { slug: String(item.industry.slug), title: String(item.industry.title ?? '') } })),
    } : null,
  };
}

export async function getPublishedCaseStudies() {
  try {
    const response = await fetch(`${API_URL}/v1/content/published?type=CASE_STUDY&limit=20`, { next: { revalidate: 60 } });
    if (!response.ok) return [];
    const payload = await response.json() as { items?: unknown };
    return Array.isArray(payload.items) ? payload.items.filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object').map(normalize) : [];
  } catch {
    return [];
  }
}

export async function getPublishedCaseStudyBySlug(slug: string) {
  return (await getPublishedCaseStudies()).find((item) => item.slug === slug);
}

export function caseStudyText(study: PublicCaseStudy, key: string, fallback = '') {
  const value = study.body[key];
  return typeof value === 'string' ? value : fallback;
}
