import type { ContentStatus, LeadStatus } from '@dottech/types';
export declare const contentTransitions: readonly {
    from: ContentStatus;
    to: ContentStatus;
}[];
export declare const leadTransitions: readonly {
    from: LeadStatus;
    to: LeadStatus;
}[];
export declare function transitionContent(from: ContentStatus, to: ContentStatus): "DRAFT" | "IN_REVIEW" | "CHANGES_REQUESTED" | "APPROVED" | "SCHEDULED" | "PUBLISHED" | "UNPUBLISHED" | "ARCHIVED";
export declare function transitionLead(from: LeadStatus, to: LeadStatus): "NEW" | "ASSIGNED" | "BEING_QUALIFIED" | "NEEDS_INFORMATION" | "NURTURE" | "DUPLICATE" | "UNQUALIFIED" | "QUALIFIED";
export declare function slugify(value: string): string;
