export declare function listOrganizations({ search, page, pageSize }: {
    search?: string;
    page?: number;
    pageSize?: number;
}): Promise<{
    items: ({
        _count: {
            leads: number;
            consultations: number;
            projects: number;
            enquiries: number;
            contacts: number;
        };
    } & {
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        industry: string | null;
        location: string | null;
    })[];
    total: number;
    page: number;
    pageSize: number;
}>;
export declare function getOrganization(id: string): Promise<({
    leads: {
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
    }[];
    consultations: {
        objective: string;
        id: string;
        createdAt: Date;
        organizationId: string | null;
        contactId: string | null;
        status: import("@prisma/client").$Enums.LeadStatus;
        ownerId: string | null;
        reference: string;
        timing: string | null;
    }[];
    projects: {
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        organizationId: string | null;
        status: import("@prisma/client").$Enums.ProjectStatus;
        visibility: string;
        progress: number;
    }[];
    enquiries: {
        serviceInterest: string;
        message: string;
        id: string;
        createdAt: Date;
        organizationId: string | null;
        contactId: string | null;
        source: string | null;
    }[];
    contacts: {
        name: string;
        email: string;
        id: string;
        organizationId: string | null;
        phone: string | null;
    }[];
} & {
    name: string;
    id: string;
    createdAt: Date;
    updatedAt: Date;
    industry: string | null;
    location: string | null;
}) | null>;
export declare function listContacts({ search, page, pageSize }: {
    search?: string;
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
        _count: {
            leads: number;
            consultations: number;
            enquiries: number;
        };
    } & {
        name: string;
        email: string;
        id: string;
        organizationId: string | null;
        phone: string | null;
    })[];
    total: number;
    page: number;
    pageSize: number;
}>;
