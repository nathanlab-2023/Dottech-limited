export declare function listNotifications({ search, status, page, pageSize }: {
    search?: string;
    status?: string;
    page?: number;
    pageSize?: number;
}): Promise<{
    items: ({
        template: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            body: string;
            key: string;
            subject: string;
            active: boolean;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("@prisma/client").$Enums.NotificationStatus;
        body: string;
        subject: string;
        templateId: string | null;
        event: string;
        recipient: string;
        attempts: number;
        lastError: string | null;
        sentAt: Date | null;
        nextAttemptAt: Date | null;
    })[];
    total: number;
    page: number;
    pageSize: number;
}>;
export declare function listNotificationTemplates(): Promise<{
    name: string;
    id: string;
    createdAt: Date;
    updatedAt: Date;
    body: string;
    key: string;
    subject: string;
    active: boolean;
}[]>;
export declare function retryNotification(id: string, actorId: string): Promise<{
    id: string;
    createdAt: Date;
    updatedAt: Date;
    status: import("@prisma/client").$Enums.NotificationStatus;
    body: string;
    subject: string;
    templateId: string | null;
    event: string;
    recipient: string;
    attempts: number;
    lastError: string | null;
    sentAt: Date | null;
    nextAttemptAt: Date | null;
}>;
