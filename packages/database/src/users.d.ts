import type { UserRole } from '@dottech/types';
export declare function listUsers({ search, page, pageSize }: {
    search?: string;
    page?: number;
    pageSize?: number;
}): Promise<{
    items: {
        name: string;
        email: string;
        id: string;
        role: import("@prisma/client").$Enums.UserRole;
        disabledAt: Date | null;
        createdAt: Date;
        _count: {
            ownedLeads: number;
            auditLogs: number;
        };
    }[];
    total: number;
    page: number;
    pageSize: number;
}>;
export declare function createStaffUser({ email, name, password, role, actorId }: {
    email: string;
    name: string;
    password: string;
    role: UserRole;
    actorId: string;
}): Promise<{
    id: string;
    email: string;
    name: string;
    role: import("@prisma/client").$Enums.UserRole;
}>;
export declare function disableStaffUser({ id, actorId, reason }: {
    id: string;
    actorId: string;
    reason: string;
}): Promise<{
    name: string;
    email: string;
    id: string;
    role: import("@prisma/client").$Enums.UserRole;
    disabledAt: Date | null;
}>;
