import type { ContentStatus, LeadStatus } from '@dottech/types';
import { contentStatuses, leadStatuses } from '@dottech/types';

export function isContentStatus(value: string): value is ContentStatus { return contentStatuses.includes(value as ContentStatus); }
export function isLeadStatus(value: string): value is LeadStatus { return leadStatuses.includes(value as LeadStatus); }

export function assertRequiredFields(input: Record<string, unknown>, fields: string[]) {
	const missing = fields.filter((field) => typeof input[field] !== 'string' || !String(input[field]).trim());
	if (missing.length) throw new Error(`Missing required fields: ${missing.join(', ')}`);
}

export function assertSlug(slug: string) {
	if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error('Slug must contain lowercase letters, numbers and hyphens only.');
}

export function assertIntakePayload(input: Record<string, unknown>, kind: 'enquiry' | 'consultation') {
	const fields = kind === 'enquiry' ? ['name', 'email', 'serviceInterest', 'message'] : ['name', 'email', 'objective'];
	assertRequiredFields(input, fields);
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(input.email))) throw new Error('A valid email address is required.');
}

export function assertTransition<T extends string>(allowed: readonly { from: T; to: T }[], from: T, to: T) {
	if (from === to || !allowed.some((transition) => transition.from === from && transition.to === to)) throw new Error(`Invalid workflow transition: ${from} -> ${to}`);
}
