export declare function listEnquiries({ search, page, pageSize }: {
    search?: string;
    page?: number;
    pageSize?: number;
}): Promise<{
    items: ({
        lead: {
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
    } & {
        serviceInterest: string;
        message: string;
        id: string;
        createdAt: Date;
        organizationId: string | null;
        contactId: string | null;
        source: string | null;
    })[];
    total: number;
    page: number;
    pageSize: number;
}>;
export declare function listConsultations({ search, status, page, pageSize }: {
    search?: string;
    status?: string;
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
    } & {
        objective: string;
        id: string;
        createdAt: Date;
        organizationId: string | null;
        contactId: string | null;
        status: import("@prisma/client").$Enums.LeadStatus;
        ownerId: string | null;
        reference: string;
        timing: string | null;
    })[];
    total: number;
    page: number;
    pageSize: number;
}>;
export declare function createPublicEnquiry(input: {
    name: string;
    email: string;
    phone?: string;
    organization?: string;
    serviceInterest: string;
    message: string;
    source?: string;
}): Promise<{
    enquiry: {
        serviceInterest: string;
        message: string;
        id: string;
        createdAt: Date;
        organizationId: string | null;
        contactId: string | null;
        source: string | null;
    };
    lead: {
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
    };
}>;
export declare function createPublicConsultation(input: {
    name: string;
    email: string;
    phone?: string;
    organization?: string;
    objective: string;
    timing?: string;
}): Promise<{
    objective: string;
    id: string;
    createdAt: Date;
    organizationId: string | null;
    contactId: string | null;
    status: import("@prisma/client").$Enums.LeadStatus;
    ownerId: string | null;
    reference: string;
    timing: string | null;
}>;
