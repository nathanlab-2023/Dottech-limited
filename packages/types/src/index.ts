export const contentStatuses = ['DRAFT', 'IN_REVIEW', 'CHANGES_REQUESTED', 'APPROVED', 'SCHEDULED', 'PUBLISHED', 'UNPUBLISHED', 'ARCHIVED'] as const;
export type ContentStatus = (typeof contentStatuses)[number];

export const leadStatuses = ['NEW', 'ASSIGNED', 'BEING_QUALIFIED', 'NEEDS_INFORMATION', 'NURTURE', 'DUPLICATE', 'UNQUALIFIED', 'QUALIFIED'] as const;
export type LeadStatus = (typeof leadStatuses)[number];

export const userRoles = ['SUPER_ADMIN', 'ADMINISTRATOR', 'CONTENT_MANAGER', 'COMMERCIAL', 'PROJECT_MANAGER', 'SUPPORT', 'TRAINING_MANAGER', 'ANALYST'] as const;
export type UserRole = (typeof userRoles)[number];

export type PermissionResource = 'content' | 'media' | 'leads' | 'consultations' | 'projects' | 'users' | 'analytics' | 'notifications' | 'audit' | 'settings';
export type PermissionAction = 'read' | 'create' | 'update' | 'delete' | 'assign' | 'approve' | 'publish' | 'export' | 'manage';

export type LeadRecord = { id: string; organizationId?: string; contactId?: string; serviceInterest: string; status: LeadStatus; ownerId?: string; followUpAt?: string; source?: string };
export type ContentRecord = { id: string; type: 'PAGE' | 'SERVICE' | 'SOLUTION' | 'INDUSTRY' | 'INSIGHT' | 'RESOURCE' | 'FAQ'; title: string; slug: string; status: ContentStatus; authorId: string; publishedAt?: string; version: number };
