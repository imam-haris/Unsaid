import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';
const prisma = new PrismaClient();

async function main() {
  const email = 'admin@example.com';
  const password = 'admin123';
  const hashedPassword = await hash(password, 12);

  const user = await prisma.user.upsert({
    where: { email },
    update: { hashedPassword, role: 'ADMIN' },
    create: {
      email,
      hashedPassword,
      role: 'ADMIN',
      name: 'Admin User'
    }
  });

  console.log(`Password for ${email} has been set to: ${password}`);
}

main().catch(console.error).finally(() => prisma.$disconnect());
