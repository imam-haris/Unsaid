/**
 * Shared helpers for Stream Video meeting room IDs and user IDs.
 */

export function sanitizeStreamId(value: string): string {
  return value.replace(/[^a-zA-Z0-9_-]/g, '-');
}

export function buildAssignmentCallId(counsellorId: string, patientId: string): string {
  return `call-${sanitizeStreamId(counsellorId)}-${sanitizeStreamId(patientId)}`;
}

/**
 * Ensures the signed-in patient has an active counsellor assignment and
 * returns the deterministic Stream call ID shared with that counsellor.
 */
export async function resolvePatientCallId(patientId: string): Promise<{
  callId?: string;
  error?: string;
  status?: number;
}> {
  const res = await fetch('/api/assignments');
  if (!res.ok) {
    return { error: 'Please sign in to start a video consultation.', status: res.status };
  }

  const data = await res.json();
  let assignment = data?.assignment;

  if (!assignment) {
    const createRes = await fetch('/api/assignments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    const createData = await createRes.json().catch(() => ({}));
    if (!createRes.ok) {
      return {
        error: createData?.error || 'No counsellors are currently available.',
        status: createRes.status,
      };
    }
    assignment = createData?.assignment;
  }

  if (!assignment?.counsellorId) {
    return { error: 'Unable to find an assigned counsellor.', status: 404 };
  }

  return {
    callId: buildAssignmentCallId(assignment.counsellorId, patientId),
  };
}
