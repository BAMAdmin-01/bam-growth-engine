import { NextResponse } from 'next/server';
import { suggestAddresses } from '@/lib/address-suggest';
import { clientKey, errorBody, rateLimit, sameOrigin } from '@/lib/http';

export async function GET(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  if (!rateLimit(clientKey(req, 'address-suggest'), 30)) return errorBody('rate_limited', 429);
  const url = new URL(req.url);
  const query = url.searchParams.get('q') ?? '';
  const sessionToken = (url.searchParams.get('session') ?? '').slice(0, 80);
  const result = await suggestAddresses({ query, sessionToken });
  return NextResponse.json({
    provider: result.provider,
    demo: result.demo,
    suggestions: result.suggestions,
  });
}
