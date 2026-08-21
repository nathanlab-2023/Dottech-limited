import { UserRole } from '@prisma/client';
import { hashPassword } from '@dottech/auth';
import { getDatabase } from '../src';

async function main() {
  const prisma = getDatabase();
  const email = process.env.ADMIN_SEED_EMAIL ?? 'admin@dottech.com';
  const password = process.env.ADMIN_SEED_PASSWORD;
  if (!password) throw new Error('ADMIN_SEED_PASSWORD must be configured before seeding.');

  await prisma.user.upsert({
    where: { email },
    update: {},
    create: { email, name: 'Dot Tech Administrator', passwordHash: await hashPassword(password), role: UserRole.ADMINISTRATOR },
  });
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
