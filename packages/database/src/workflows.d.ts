import type { ContentStatus, LeadStatus } from '@dottech/types';
export declare function getLeadRecord(id: string): Promise<({
    enquiry: {
        serviceInterest: string;
        message: string;
        id: string;
        createdAt: Date;
        organizationId: string | null;
        contactId: string | null;
        source: string | null;
    } | null;
    organization: {
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        industry: string | null;
        location: string | null;
    } | null;
    contact: {
        name: string;
        email: string;
        id: string;
        organizationId: string | null;
        phone: string | null;
    } | null;
    owner: {
        name: string;
        email: string;
        id: string;
        passwordHash: string;
        role: import("@prisma/client").$Enums.UserRole;
        disabledAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    } | null;
    activities: {
        id: string;
        createdAt: Date;
        actorId: string | null;
        action: string;
        leadId: string;
        details: import("@prisma/client/runtime/client").JsonValue | null;
    }[];
} & {
    serviceInterest: string;
    id: string;
    createdAt: Date;
    updatedAt: Date;
    organizationId: string | null;
    contactId: string | null;
    enquiryId: string | null;
    status: import("@prisma/client").$Enums.LeadStatus;
    ownerId: string | null;
    followUpAt: Date | null;
    source: string | null;
}) | null>;
export declare function getContentRecord(id: string): Promise<({
    author: {
        name: string;
        email: string;
        id: string;
        passwordHash: string;
        role: import("@prisma/client").$Enums.UserRole;
        disabledAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    };
    versions: {
        id: string;
        createdAt: Date;
        body: import("@prisma/client/runtime/client").JsonValue;
        version: number;
        contentId: string;
    }[];
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    status: import("@prisma/client").$Enums.ContentStatus;
    type: string;
    title: string;
    slug: string;
    body: import("@prisma/client/runtime/client").JsonValue | null;
    version: number;
    authorId: string;
    publishedAt: Date | null;
}) | null>;
export declare function listAuditLogs({ search, page, pageSize }: {
    search?: string;
    page?: number;
    pageSize?: number;
}): Promise<{
    items: ({
        actor: {
            name: string;
            email: string;
            id: string;
            passwordHash: string;
            role: import("@prisma/client").$Enums.UserRole;
            disabledAt: Date | null;
            createdAt: Date;
            updatedAt: Date;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        actorId: string | null;
        action: string;
        targetType: string;
        targetId: string | null;
        outcome: string;
        reason: string | null;
        metadata: import("@prisma/client/runtime/client").JsonValue | null;
    })[];
    total: number;
    page: number;
    pageSize: number;
}>;
export declare function listLeadRecords({ search, status, page, pageSize }: {
    search?: string;
    status?: LeadStatus;
    page?: number;
    pageSize?: number;
}): Promise<{
    items: ({
        organization: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            industry: string | null;
            location: string | null;
        } | null;
        contact: {
            name: string;
            email: string;
            id: string;
            organizationId: string | null;
            phone: string | null;
        } | null;
        owner: {
            name: string;
            email: string;
            id: string;
            passwordHash: string;
            role: import("@prisma/client").$Enums.UserRole;
            disabledAt: Date | null;
            createdAt: Date;
            updatedAt: Date;
        } | null;
    } & {
        serviceInterest: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        organizationId: string | null;
        contactId: string | null;
        enquiryId: string | null;
        status: import("@prisma/client").$Enums.LeadStatus;
        ownerId: string | null;
        followUpAt: Date | null;
        source: string | null;
    })[];
    total: number;
    page: number;
    pageSize: number;
}>;
export declare function listContentRecords({ search, status, page, pageSize }: {
    search?: string;
    status?: ContentStatus;
    page?: number;
    pageSize?: number;
}): Promise<{
    items: ({
        author: {
            name: string;
            email: string;
            id: string;
            passwordHash: string;
            role: import("@prisma/client").$Enums.UserRole;
            disabledAt: Date | null;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("@prisma/client").$Enums.ContentStatus;
        type: string;
        title: string;
        slug: string;
        body: import("@prisma/client/runtime/client").JsonValue | null;
        version: number;
        authorId: string;
        publishedAt: Date | null;
    })[];
    total: number;
    page: number;
    pageSize: number;
}>;
export declare function transitionContentRecord({ id, to, actorId, reason }: {
    id: string;
    to: ContentStatus;
    actorId?: string;
    reason?: string;
}): Promise<{
    id: string;
    createdAt: Date;
    updatedAt: Date;
    status: import("@prisma/client").$Enums.ContentStatus;
    type: string;
    title: string;
    slug: string;
    body: import("@prisma/client/runtime/client").JsonValue | null;
    version: number;
    authorId: string;
    publishedAt: Date | null;
}>;
export declare function transitionLeadRecord({ id, to, actorId, reason }: {
    id: string;
    to: LeadStatus;
    actorId?: string;
    reason?: string;
}): Promise<{
    serviceInterest: string;
    id: string;
    createdAt: Date;
    updatedAt: Date;
    organizationId: string | null;
    contactId: string | null;
    enquiryId: string | null;
    status: import("@prisma/client").$Enums.LeadStatus;
    ownerId: string | null;
    followUpAt: Date | null;
    source: string | null;
}>;
