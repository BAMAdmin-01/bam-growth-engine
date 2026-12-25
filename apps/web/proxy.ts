import { NextResponse, type NextRequest } from 'next/server';
import { resolveRedirect } from './lib/redirects';

export function proxy(request: NextRequest) {
  const redirect = resolveRedirect({
    host: request.headers.get('host') ?? '',
    pathname: request.nextUrl.pathname,
  });
  if (redirect) {
    const destination = redirect.destination.startsWith('http')
      ? new URL(redirect.destination)
      : new URL(redirect.destination, request.url);
    destination.search = request.nextUrl.search;
    return NextResponse.redirect(destination, 301);
  }

  const response = NextResponse.next();
  const path = request.nextUrl.pathname;
  const privatePath =
    path.startsWith('/admin') ||
    path.startsWith('/book') ||
    path.startsWith('/my-booking') ||
    path.startsWith('/api');
  if (process.env.PRODUCTION !== 'true' || privatePath) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
