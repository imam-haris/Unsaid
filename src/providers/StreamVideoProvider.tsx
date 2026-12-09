'use client';

import { ReactNode, useEffect, useState } from 'react';
import { StreamVideoClient, StreamVideo } from '@stream-io/video-react-sdk';
import { useSession } from 'next-auth/react';
import { sanitizeStreamId } from '@/lib/meeting';

const apiKey = process.env.NEXT_PUBLIC_STREAM_API_KEY;

const StreamVideoProvider = ({ children }: { children: ReactNode }) => {
  const { data: session, status } = useSession();
  const [videoClient, setVideoClient] = useState<StreamVideoClient | null>(null);

  const rawUserId =
    session?.user?.id || session?.user?.email || session?.user?.name || '';
  const userName = session?.user?.name || session?.user?.email || 'User';
  const userImage = session?.user?.image || undefined;

  useEffect(() => {
    if (status !== 'authenticated' || !rawUserId) {
      setVideoClient(null);
      return;
    }

    if (!apiKey) {
      console.error('[StreamVideoProvider] NEXT_PUBLIC_STREAM_API_KEY is missing');
      return;
    }

    const tokenProvider = async () => {
      const response = await fetch('/api/stream-token');
      if (!response.ok) {
        const message = await response.text().catch(() => 'Failed to fetch Stream token');
        throw new Error(message || `Token request failed (${response.status})`);
      }
      const data = await response.json();
      if (!data?.token) {
        throw new Error('Stream token missing from response');
      }
      return data.token as string;
    };

    const client = new StreamVideoClient({
      apiKey,
      user: {
        id: sanitizeStreamId(rawUserId),
        name: userName,
        image: userImage,
      },
      tokenProvider,
    });

    setVideoClient(client);

    return () => {
      client.disconnectUser().catch((err) => {
        console.error('[StreamVideoProvider] Error disconnecting user:', err);
      });
      setVideoClient(null);
    };
  }, [status, rawUserId, userName, userImage]);

  if (!videoClient) return <>{children}</>;

  return (
    <StreamVideo client={videoClient}>
      {children}
    </StreamVideo>
  );
};

export default StreamVideoProvider;
