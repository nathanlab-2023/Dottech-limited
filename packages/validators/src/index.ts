import type { ContentStatus, LeadStatus } from '@dottech/types';
import { contentStatuses, leadStatuses } from '@dottech/types';

export function isContentStatus(value: string): value is ContentStatus { return contentStatuses.includes(value as ContentStatus); }
export function isLeadStatus(value: string): value is LeadStatus { return leadStatuses.includes(value as LeadStatus); }

export function assertRequiredFields(input: Record<string, unknown>, fields: string[]) {
  const missing = fields.filter((field) => typeof input[field] !== 'string' || !String(input[field]).trim());
  if (missing.length) throw new Error(`Missing required fields: ${missing.join(', ')}`);
}

export function assertMaxLength(input: Record<string, unknown>, limits: Record<string, number>) {
  for (const [field, limit] of Object.entries(limits)) {
    const value = input[field];
    if (typeof value === 'string' && value.length > limit) throw new Error(`${field} exceeds the maximum length of ${limit} characters.`);
  }
}

export function assertSlug(slug: string) {
  if (typeof slug !== 'string' || slug.length === 0 || slug.length > 100 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error('Slug must contain lowercase letters, numbers and hyphens only and be at most 100 characters.');
  }
}

export function assertIntakePayload(input: Record<string, unknown>, kind: 'enquiry' | 'consultation') {
  const fields = kind === 'enquiry' ? ['name', 'email', 'serviceInterest', 'message'] : ['name', 'email', 'objective'];
  assertRequiredFields(input, fields);
  assertMaxLength(input, {
    name: 160,
    email: 320,
    phone: 40,
    organization: 240,
    serviceInterest: 1000,
    objective: 5000,
    message: 10000,
    timing: 200,
    source: 200,
    medium: 200,
    campaign: 300,
    content: 300,
    term: 300,
    landingPage: 2000,
    referrer: 2000,
    sessionKey: 128,
  });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(input.email))) throw new Error('A valid email address is required.');
}

export function assertTransition<T extends string>(allowed: readonly { from: T; to: T }[], from: T, to: T) {
  if (from === to || !allowed.some((transition) => transition.from === from && transition.to === to)) throw new Error(`Invalid workflow transition: ${from} -> ${to}`);
}
