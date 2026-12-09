import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { hash } from 'bcryptjs';
import { Role } from '@prisma/client';

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const { users } = body;

    if (!Array.isArray(users)) {
      return NextResponse.json({ error: 'Invalid data format' }, { status: 400 });
    }

    let createdCount = 0;
    const defaultPassword = 'UnsaidUser123!'; // Default password for bulk uploaded users
    const hashedPassword = await hash(defaultPassword, 10);

    for (const user of users) {
      const email = typeof user?.email === 'string' ? user.email.trim().toLowerCase() : '';
      const name = typeof user?.name === 'string' ? user.name.trim() : '';
      if (!email || !name) {
        continue; // Skip invalid entries
      }

      // Normalize role
      let role: Role = 'USER';
      if (typeof user?.role === 'string') {
        const upperRole = user.role.trim().toUpperCase();
        if (upperRole === 'COUNSELLOR' || upperRole === 'ADMIN' || upperRole === 'USER') {
          role = upperRole as Role;
        }
      }

      try {
        // Check if user exists
        const existingUser = await prisma.user.findUnique({
          where: { email },
        });

        if (!existingUser) {
          await prisma.user.create({
            data: {
              name,
              email,
              hashedPassword: hashedPassword,
              role: role,
              mustChangePassword: true,
            },
          });
          createdCount++;
        }
      } catch (error) {
        console.error(`Failed to create user ${email}:`, error);
        // Continue with next user even if one fails
      }
    }

    return NextResponse.json({ 
      message: 'Users processed successfully', 
      count: createdCount 
    });

  } catch (error) {
    console.error('Error processing user upload:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
