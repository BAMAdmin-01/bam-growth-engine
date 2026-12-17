import { publicPaths } from '@/content/paths';
import type { ConsentChoice } from './gtm';

export const CLARITY_READY_EVENT = 'clarity_ready';

const deniedPrefixes = ['/book', '/checkout', '/admin', '/account', '/api', '/my-booking'];

const recoveryParams = ['resume', 'booking', 'payment', 'hold', 'recovery'];

const allowedPaths = new Set(publicPaths.filter((page) => !page.noindex).map((page) => page.path));

/** /contact is the same page as /contact-us. */
allowedPaths.add('/contact');

export interface ClaritySession {
  activated: boolean;
  emitted: Set<string>;
}

export function createClaritySession(): ClaritySession {
  return { activated: false, emitted: new Set() };
}

function normalizePath(value: string): { path: string; search: string } {
  const [rawPath = '/', rawSearch = ''] = value.split('?');
  const path = rawPath.replace(/\/+$/, '') || '/';
  return { path, search: rawSearch };
}

function isDeniedPath(path: string): boolean {
  return deniedPrefixes.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}

function isAllowedPath(path: string): boolean {
  if (allowedPaths.has(path)) return true;
  return path.startsWith('/services/');
}

/** Public marketing pages only. Booking, payment, admin, and resume links are out. */
export function isClarityEligiblePath(pathname: string): boolean {
  const { path, search } = normalizePath(pathname);
  const params = new URLSearchParams(search);
  if (recoveryParams.some((key) => params.has(key))) return false;
  if (isDeniedPath(path)) return false;
  return isAllowedPath(path);
}

export function clarityMayEmit(input: {
  production: boolean;
  analyticsEnabled: boolean;
  gtmActive: boolean;
  analyticsStorage: ConsentChoice;
  path: string;
}): boolean {
  return (
    input.production === true &&
    input.analyticsEnabled === true &&
    input.gtmActive === true &&
    input.analyticsStorage === 'granted' &&
    isClarityEligiblePath(input.path)
  );
}

export interface ClarityRouteEffects {
  emitted: boolean;
  stopped: boolean;
  hardNavigate: boolean;
}

/**
 * Push clarity_ready once per eligible page, or tear Clarity down with a full
 * navigation when a session that already started moves onto a sensitive route.
 * Staging never sets activated, so those transitions stay client-side.
 */
export function applyClarityRoute(input: {
  production: boolean;
  analyticsEnabled: boolean;
  gtmActive: boolean;
  analyticsStorage: ConsentChoice;
  path: string;
  session: ClaritySession;
  push: (event: { event: typeof CLARITY_READY_EVENT }) => void;
  stop: () => void;
  hardNavigate: (url: string) => void;
}): ClarityRouteEffects {
  const eligible = isClarityEligiblePath(input.path);
  if (input.session.activated && !eligible) {
    input.session.activated = false;
    input.stop();
    input.hardNavigate(input.path);
    return { emitted: false, stopped: true, hardNavigate: true };
  }
  if (!clarityMayEmit(input) || input.session.emitted.has(normalizePath(input.path).path)) {
    return { emitted: false, stopped: false, hardNavigate: false };
  }
  input.session.emitted.add(normalizePath(input.path).path);
  input.session.activated = true;
  input.push({ event: CLARITY_READY_EVENT });
  return { emitted: true, stopped: false, hardNavigate: false };
}
