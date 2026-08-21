export declare function listProjects({ search, page, pageSize }: {
    search?: string;
    page?: number;
    pageSize?: number;
}): Promise<{
    items: {
        progress: number;
        organization: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            industry: string | null;
            location: string | null;
        } | null;
        milestones: {
            id: string;
            status: import("@prisma/client").$Enums.MilestoneStatus;
            title: string;
            projectId: string;
            dueAt: Date | null;
            completedAt: Date | null;
        }[];
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        organizationId: string | null;
        status: import("@prisma/client").$Enums.ProjectStatus;
        visibility: string;
    }[];
    total: number;
    page: number;
    pageSize: number;
}>;
export declare function getProject(id: string): Promise<{
    progress: number;
    organization: {
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        industry: string | null;
        location: string | null;
    } | null;
    milestones: {
        id: string;
        status: import("@prisma/client").$Enums.MilestoneStatus;
        title: string;
        projectId: string;
        dueAt: Date | null;
        completedAt: Date | null;
    }[];
    name: string;
    id: string;
    createdAt: Date;
    updatedAt: Date;
    organizationId: string | null;
    status: import("@prisma/client").$Enums.ProjectStatus;
    visibility: string;
} | null>;
export declare function updateMilestone({ id, status, actorId, reason }: {
    id: string;
    status: 'PLANNED' | 'IN_PROGRESS' | 'BLOCKED' | 'COMPLETE';
    actorId: string;
    reason?: string;
}): Promise<{
    milestone: {
        id: string;
        status: import("@prisma/client").$Enums.MilestoneStatus;
        title: string;
        projectId: string;
        dueAt: Date | null;
        completedAt: Date | null;
    };
    progress: number;
}>;
