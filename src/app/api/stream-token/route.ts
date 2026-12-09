import { StreamClient } from '@stream-io/node-sdk';
import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';
import { authOptions } from '@/lib/auth';
import { sanitizeStreamId } from '@/lib/meeting';

const apiKey = process.env.NEXT_PUBLIC_STREAM_API_KEY;
const apiSecret = process.env.STREAM_SECRET_KEY;

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!apiKey || !apiSecret) {
    return NextResponse.json(
      { error: 'Stream API Key or Secret is missing' },
      { status: 500 }
    );
  }

  const rawId = session.user.id || session.user.email || session.user.name || 'anonymous';
  const userId = sanitizeStreamId(rawId);
  const client = new StreamClient(apiKey, apiSecret);

  // Expire in 1 hour
  const exp = Math.round(Date.now() / 1000) + 60 * 60;
  const issued = Math.floor(Date.now() / 1000) - 60;

  const token = client.createToken(userId, exp, issued);

  return NextResponse.json({ token, userId });
}
