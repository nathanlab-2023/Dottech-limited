import { Prisma } from '@prisma/client';
export declare function recordAnalyticsEvent(input: {
    name: string;
    path?: string;
    source?: string;
    sessionKey?: string;
    metadata?: Record<string, unknown>;
}): Promise<{
    name: string;
    id: string;
    source: string | null;
    metadata: Prisma.JsonValue | null;
    path: string | null;
    sessionKey: string | null;
    occurredAt: Date;
}>;
export declare function getAnalyticsSummary({ since }: {
    since: Date;
}): Promise<{
    periodStart: Date;
    totals: {
        events: number;
        leads: number;
        enquiries: number;
        consultations: number;
    };
    byName: {
        name: string;
        count: number;
    }[];
    byPath: {
        path: string;
        count: number;
    }[];
    content: (Prisma.PickEnumerable<Prisma.ContentGroupByOutputType, "status"[]> & {
        _count: {
            _all: number;
        };
    })[];
    notifications: (Prisma.PickEnumerable<Prisma.NotificationGroupByOutputType, "status"[]> & {
        _count: {
            _all: number;
        };
    })[];
}>;
