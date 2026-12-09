import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { buildAssignmentCallId } from '@/lib/meeting';

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await context.params;
    if (!id) {
      return NextResponse.json({ error: 'Meeting ID is required' }, { status: 400 });
    }

    const currentUserId = session.user.id;
    const assignments = await prisma.assignment.findMany({
      where: {
        isActive: true,
        OR: [{ patientId: currentUserId }, { counsellorId: currentUserId }],
      },
      include: {
        patient: { select: { id: true, name: true, email: true } },
        counsellor: { select: { id: true, name: true, email: true } },
      },
    });

    const match = assignments.find(
      (a) => buildAssignmentCallId(a.counsellorId, a.patientId) === id
    );

    if (!match) {
      return NextResponse.json(
        { error: 'You are not authorized to join this consultation room.' },
        { status: 403 }
      );
    }

    const isCounsellor = match.counsellorId === currentUserId;
    const counsellorName = match.counsellor.name || match.counsellor.email || 'Counsellor';
    const patientName = match.patient.name || match.patient.email || 'Patient';

    return NextResponse.json({
      authorized: true,
      callId: id,
      userRole: isCounsellor ? 'COUNSELLOR' : 'USER',
      counsellorId: match.counsellorId,
      patientId: match.patientId,
      counsellorName,
      patientName,
      peerName: isCounsellor ? patientName : counsellorName,
      peerRole: isCounsellor ? 'Patient' : 'Counsellor',
    });
  } catch (error) {
    console.error('GET /api/meeting/[id] error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
