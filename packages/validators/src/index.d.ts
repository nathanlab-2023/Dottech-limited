import type { ContentStatus, LeadStatus } from '@dottech/types';
export declare function isContentStatus(value: string): value is ContentStatus;
export declare function isLeadStatus(value: string): value is LeadStatus;
export declare function assertRequiredFields(input: Record<string, unknown>, fields: string[]): void;
export declare function assertSlug(slug: string): void;
export declare function assertIntakePayload(input: Record<string, unknown>, kind: 'enquiry' | 'consultation'): void;
export declare function assertTransition<T extends string>(allowed: readonly {
    from: T;
    to: T;
}[], from: T, to: T): void;
