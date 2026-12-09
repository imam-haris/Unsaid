'use client';

import { useState, useEffect } from 'react';
import {
  Call,
  StreamCall,
  ParticipantView,
  useStreamVideoClient,
  useCallStateHooks,
  useCall,
} from '@stream-io/video-react-sdk';
import { useParams, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { Loader2, PhoneOff, Mic, MicOff, Video, VideoOff, AlertCircle } from 'lucide-react';

type MeetingMetadata = {
  authorized: boolean;
  callId: string;
  userRole: 'COUNSELLOR' | 'USER';
  counsellorName: string;
  patientName: string;
  peerName: string;
  peerRole: 'Patient' | 'Counsellor';
};

const MeetingUI = ({ meta }: { meta: MeetingMetadata }) => {
  const router = useRouter();
  const call = useCall();
  const { useParticipants, useMicrophoneState, useCameraState } = useCallStateHooks();
  const [isLeaving, setIsLeaving] = useState(false);

  const participants = useParticipants();
  const mic = useMicrophoneState();
  const cam = useCameraState();

  const isMicEnabled = mic.status === 'enabled';
  const isCamEnabled = cam.status === 'enabled';

  const localParticipant = participants.find((p) => p.isLocalParticipant);
  const remoteParticipants = participants.filter((p) => !p.isLocalParticipant);
  const mainRemoteParticipant = remoteParticipants[0];

  if (!call) return null;

  const localLabel = meta.userRole === 'COUNSELLOR' ? 'You (Counsellor)' : 'You (Patient)';
  const peerLabel = meta.peerName || meta.peerRole;

  const handleEndSession = async () => {
    if (isLeaving) return;
    setIsLeaving(true);
    try {
      await call.leave();
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (!msg.includes('already been left')) {
        console.error('Failed to leave call cleanly:', err);
      }
    } finally {
      router.push('/dashboard');
    }
  };

  return (
    <div className="h-screen w-full bg-white overflow-hidden flex flex-col">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-6 z-[100] flex justify-between items-center bg-gradient-to-b from-white/90 to-transparent">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#FB8728] flex items-center justify-center font-bold text-white shadow-lg ring-2 ring-[#FB8728]/20">
            {peerLabel[0]?.toUpperCase() || 'C'}
          </div>
          <div className="drop-shadow-sm">
            <h1 className="text-slate-900 font-unsaid font-extrabold text-xl">
              Consultation with {peerLabel}
            </h1>
            <p className="text-slate-500 text-xs font-medium tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Secure End-to-End Encrypted Call
            </p>
          </div>
        </div>
      </div>

      {/* Video Area */}
      <div className="flex-1 w-full bg-[#f8f9fa] flex items-center justify-center overflow-hidden">
        <div className="w-full h-full max-w-[1600px] px-6 pt-24 pb-32 flex flex-col md:flex-row gap-6">
          {/* Remote Participant */}
          <div className="flex-1 rounded-3xl overflow-hidden bg-slate-100 border-2 border-slate-200 shadow-xl relative group">
            {mainRemoteParticipant ? (
              <ParticipantView
                participant={mainRemoteParticipant}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 text-slate-400 gap-4">
                <div className="w-24 h-24 rounded-full bg-slate-200 flex items-center justify-center text-4xl font-bold animate-pulse">
                  {peerLabel[0]?.toUpperCase() || '?'}
                </div>
                <p className="font-medium">Waiting for {peerLabel} to join...</p>
              </div>
            )}
            <div className="absolute top-4 left-4 z-10 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-bold">
              {peerLabel}
            </div>
          </div>

          {/* Local Participant */}
          <div className="flex-1 rounded-3xl overflow-hidden bg-slate-100 border-2 border-slate-200 shadow-xl relative group">
            {localParticipant ? (
              <ParticipantView
                participant={localParticipant}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Loader2 className="animate-spin text-slate-300" size={48} />
              </div>
            )}
            <div className="absolute top-4 left-4 z-10 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-bold">
              {localLabel}
            </div>
          </div>
        </div>
      </div>

      {/* Controls Container */}
      <div className="absolute bottom-10 left-0 right-0 flex items-center justify-center z-[100]">
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl px-6 py-4 border border-slate-200 shadow-2xl flex items-center gap-4">
          <button
            onClick={() => call.microphone.toggle()}
            className={`p-4 rounded-xl transition-all cursor-pointer ${
              isMicEnabled
                ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                : 'bg-red-500/10 text-red-600 ring-1 ring-red-500/30'
            }`}
            title={isMicEnabled ? 'Mute' : 'Unmute'}
          >
            {isMicEnabled ? <Mic size={24} /> : <MicOff size={24} />}
          </button>

          <button
            onClick={() => call.camera.toggle()}
            className={`p-4 rounded-xl transition-all cursor-pointer ${
              isCamEnabled
                ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                : 'bg-red-500/10 text-red-600 ring-1 ring-red-500/30'
            }`}
            title={isCamEnabled ? 'Stop Video' : 'Start Video'}
          >
            {isCamEnabled ? <Video size={24} /> : <VideoOff size={24} />}
          </button>

          <button
            onClick={handleEndSession}
            disabled={isLeaving}
            className="p-4 rounded-xl bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white transition-all flex items-center gap-2 px-8 shadow-lg shadow-red-900/20 cursor-pointer"
          >
            <PhoneOff size={24} />
            <span className="font-bold">{isLeaving ? 'Leaving...' : 'End Session'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const MeetingRoom = () => {
  const params = useParams();
  const id = params?.id as string;
  const router = useRouter();
  const { status } = useSession();
  const client = useStreamVideoClient();

  const [meta, setMeta] = useState<MeetingMetadata | null>(null);
  const [call, setCall] = useState<Call | null>(null);
  const [isJoined, setIsJoined] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.replace('/signin');
    }
  }, [status, router]);

  useEffect(() => {
    if (status !== 'authenticated' || !id) return;

    let cancelled = false;
    setError(null);

    fetch(`/api/meeting/${encodeURIComponent(id)}`)
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data?.error || 'Unable to authorize meeting room');
        }
        if (!cancelled) {
          setMeta(data as MeetingMetadata);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to verify consultation access');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [status, id]);

  useEffect(() => {
    if (!client || !id || !meta?.authorized) return;

    let cancelled = false;
    const myCall = client.call('default', id);

    myCall
      .join({ create: true })
      .then(async () => {
        if (cancelled) {
          await myCall.leave().catch(() => {});
          return;
        }
        await myCall.microphone.disable().catch(() => {});
        await myCall.camera.disable().catch(() => {});
        setCall(myCall);
        setIsJoined(true);
      })
      .catch((err: unknown) => {
        console.error('Failed to join call', err);
        if (!cancelled) {
          const message = err instanceof Error ? err.message : 'Could not join video room';
          setError(message);
        }
      });

    return () => {
      cancelled = true;
      setIsJoined(false);
      setCall(null);
      myCall.leave().catch((err: Error) => {
        if (!err.message?.includes('already been left')) {
          console.error('Failed to leave call', err);
        }
      });
    };
  }, [client, id, meta]);

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#F7F4F2] px-6 text-center">
        <AlertCircle className="text-red-500 mb-4" size={48} />
        <h2 className="font-unsaid font-extrabold text-2xl text-[#736B66] mb-2">
          Unable to Join Consultation
        </h2>
        <p className="text-[#926247] mb-6 max-w-md">{error}</p>
        <button
          onClick={() => router.push('/dashboard')}
          className="px-6 py-3 rounded-full bg-[#A1CDD9] hover:bg-[#8ABBC8] text-white font-bold transition-colors cursor-pointer"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  if (status === 'loading' || !meta || !call || !isJoined) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#F7F4F2]">
        <Loader2 className="animate-spin text-[#A1CDD9] mb-4" size={48} />
        <p className="font-unsaid font-bold text-[#926247]">
          Initializing secure consultation room...
        </p>
      </div>
    );
  }

  return (
    <StreamCall call={call}>
      <MeetingUI meta={meta} />
    </StreamCall>
  );
};

export default MeetingRoom;
