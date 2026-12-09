"use client";

import { SessionProvider } from 'next-auth/react';
import React from 'react';
import ChatWidget from '@/components/ChatWidget';
import PresenceTracker from '@/components/PresenceTracker';
import PasswordChangeCheck from '@/components/auth/PasswordChangeCheck';
import StreamVideoProvider from '@/providers/StreamVideoProvider';

export default function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <PasswordChangeCheck />
      <PresenceTracker />
      <StreamVideoProvider>
        {children}
      </StreamVideoProvider>
      <ChatWidget />
    </SessionProvider>
  );
}
