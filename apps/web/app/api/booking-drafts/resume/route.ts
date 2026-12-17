import { NextResponse } from 'next/server';
import { clientKey, errorBody, rateLimit, sameOrigin } from '@/lib/http';
import { publicDraft, resumeBookingDraft } from '@/lib/booking-drafts';

const messages = {
  missing: 'That resume link is not valid. Start a booking and save it again.',
  expired: 'That resume link has expired. Start a booking and save a new one.',
  completed: 'That booking is already finished.',
  opted_out: 'Those saved details were removed.',
} as const;

export async function GET(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  if (!rateLimit(clientKey(req, 'draft-resume'), 30)) return errorBody('rate_limited', 429);
  const token = new URL(req.url).searchParams.get('token') ?? '';
  if (!token) return errorBody('invalid', 400);
  const result = await resumeBookingDraft(token);
  if (!result.ok) {
    return NextResponse.json(
      { error: result.error, message: messages[result.error] },
      { status: 400 },
    );
  }
  return NextResponse.json({ draft: publicDraft(result.draft) });
}
