const API_URL = process.env.API_URL ?? 'http://api:4000';

export type PublicIndustry = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  focus: string[];
  active: boolean;
  sortOrder: number;
};

export type PublicService = {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  capabilities: string[];
  active: boolean;
  sortOrder: number;
  industries: PublicIndustry[];
};

function asStringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
}

function normalizeIndustry(value: Record<string, unknown>): PublicIndustry {
  return {
    id: String(value.id ?? ''),
    slug: String(value.slug ?? ''),
    title: String(value.title ?? ''),
    summary: String(value.summary ?? ''),
    description: String(value.description ?? ''),
    focus: asStringArray(value.focus),
    active: value.active !== false,
    sortOrder: Number(value.sortOrder ?? 0),
  };
}

function normalizeService(value: Record<string, unknown>): PublicService {
  const relationships = Array.isArray(value.industries) ? value.industries : [];
  return {
    id: String(value.id ?? ''),
    slug: String(value.slug ?? ''),
    number: String(value.number ?? ''),
    title: String(value.title ?? ''),
    shortTitle: String(value.shortTitle ?? value.title ?? ''),
    summary: String(value.summary ?? ''),
    description: String(value.description ?? ''),
    capabilities: asStringArray(value.capabilities),
    active: value.active !== false,
    sortOrder: Number(value.sortOrder ?? 0),
    industries: relationships
      .map((relationship) => relationship && typeof relationship === 'object' && 'industry' in relationship ? relationship.industry : null)
      .filter((industry): industry is Record<string, unknown> => Boolean(industry) && typeof industry === 'object')
      .map(normalizeIndustry),
  };
}

async function fetchCatalogue<T>(path: string, normalize: (value: Record<string, unknown>) => T): Promise<T[]> {
  const response = await fetch(`${API_URL}${path}`, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error(`Catalogue API returned ${response.status} for ${path}.`);
  }

  const payload = (await response.json()) as { items?: unknown };
  if (!Array.isArray(payload.items)) {
    throw new Error(`Catalogue API returned an invalid response for ${path}.`);
  }

  return payload.items
    .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object')
    .map(normalize);
}

export function getPublishedServices() {
  return fetchCatalogue('/v1/services', normalizeService);
}

export function getPublishedIndustries() {
  return fetchCatalogue('/v1/industries', normalizeIndustry);
}

export async function getPublishedServiceBySlug(slug: string) {
  const services = await getPublishedServices();
  return services.find((service) => service.slug === slug);
}

export async function getPublishedIndustryBySlug(slug: string) {
  const industries = await getPublishedIndustries();
  return industries.find((industry) => industry.slug === slug);
}
