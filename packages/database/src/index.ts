import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

let client: PrismaClient | undefined;

export function getDatabase() {
	if (client) return client;
	const connectionString = process.env.DATABASE_URL;
	if (!connectionString) throw new Error('DATABASE_URL is not configured.');
	client = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
	return client;
}

export { PrismaClient };
export * from './workflows';
export * from './auth';
export * from './intake';
export * from './users';
export * from './crm';
export * from './projects';
export * from './notifications';
export * from './analytics';
export * from './settings';
