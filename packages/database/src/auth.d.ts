import { hashPassword } from '@dottech/auth';
export declare function authenticateCredentials(email: string, password: string): Promise<{
    token: string;
    user: {
        id: string;
        email: string;
        name: string;
        role: import("@prisma/client").$Enums.UserRole;
    };
} | null>;
export declare function getSessionUser(token: string): Promise<{
    name: string;
    email: string;
    id: string;
    passwordHash: string;
    role: import("@prisma/client").$Enums.UserRole;
    disabledAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
} | null>;
export declare function revokeSession(token: string): Promise<import("@prisma/client").Prisma.BatchPayload>;
export { hashPassword };
