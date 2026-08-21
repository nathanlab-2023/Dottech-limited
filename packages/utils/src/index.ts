import type { ContentStatus, LeadStatus } from '@dottech/types';
import { assertTransition } from '@dottech/validators';

export const contentTransitions: readonly { from: ContentStatus; to: ContentStatus }[] = [
	{ from: 'DRAFT', to: 'IN_REVIEW' }, { from: 'IN_REVIEW', to: 'CHANGES_REQUESTED' }, { from: 'IN_REVIEW', to: 'APPROVED' },
	{ from: 'APPROVED', to: 'SCHEDULED' }, { from: 'APPROVED', to: 'PUBLISHED' }, { from: 'SCHEDULED', to: 'PUBLISHED' },
	{ from: 'PUBLISHED', to: 'UNPUBLISHED' }, { from: 'UNPUBLISHED', to: 'ARCHIVED' }, { from: 'PUBLISHED', to: 'ARCHIVED' },
	{ from: 'CHANGES_REQUESTED', to: 'DRAFT' }, { from: 'UNPUBLISHED', to: 'DRAFT' },
];

export const leadTransitions: readonly { from: LeadStatus; to: LeadStatus }[] = [
	{ from: 'NEW', to: 'ASSIGNED' }, { from: 'NEW', to: 'DUPLICATE' }, { from: 'ASSIGNED', to: 'BEING_QUALIFIED' },
	{ from: 'BEING_QUALIFIED', to: 'NEEDS_INFORMATION' }, { from: 'BEING_QUALIFIED', to: 'NURTURE' }, { from: 'BEING_QUALIFIED', to: 'DUPLICATE' },
	{ from: 'BEING_QUALIFIED', to: 'UNQUALIFIED' }, { from: 'BEING_QUALIFIED', to: 'QUALIFIED' }, { from: 'NEEDS_INFORMATION', to: 'BEING_QUALIFIED' },
];

export function transitionContent(from: ContentStatus, to: ContentStatus) { assertTransition(contentTransitions, from, to); return to; }
export function transitionLead(from: LeadStatus, to: LeadStatus) { assertTransition(leadTransitions, from, to); return to; }

export function slugify(value: string) { return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
