export interface ClickIds {
  landingUrl: string;
  referrer: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmTerm: string | null;
  utmContent: string | null;
  gclid: string | null;
  gbraid: string | null;
  wbraid: string | null;
  fbclid: string | null;
  msclkid: string | null;
}

export interface AttributionState {
  anonId: string;
  first: ClickIds;
  last: ClickIds;
}

const SENSITIVE_PARAMS = ['email', 'phone', 'name', 'first_name', 'last_name'];

export function emptyClickIds(landingUrl: string): ClickIds {
  return {
    landingUrl,
    referrer: null,
    utmSource: null,
    utmMedium: null,
    utmCampaign: null,
    utmTerm: null,
    utmContent: null,
    gclid: null,
    gbraid: null,
    wbraid: null,
    fbclid: null,
    msclkid: null,
  };
}

export function stripSensitiveQuery(url: string): string {
  try {
    const parsed = new URL(url);
    for (const key of SENSITIVE_PARAMS) parsed.searchParams.delete(key);
    return parsed.toString();
  } catch {
    return url.slice(0, 500);
  }
}

export function clickIdsFromSearch(input: { pageUrl: string; referrer: string | null }): ClickIds {
  const landingUrl = stripSensitiveQuery(input.pageUrl).slice(0, 1000);
  const touch = emptyClickIds(landingUrl);
  touch.referrer = input.referrer ? input.referrer.slice(0, 1000) : null;
  try {
    const params = new URL(input.pageUrl).searchParams;
    const read = (key: string) => {
      const value = params.get(key);
      return value ? value.slice(0, 200) : null;
    };
    touch.utmSource = read('utm_source');
    touch.utmMedium = read('utm_medium');
    touch.utmCampaign = read('utm_campaign');
    touch.utmTerm = read('utm_term');
    touch.utmContent = read('utm_content');
    touch.gclid = read('gclid');
    touch.gbraid = read('gbraid');
    touch.wbraid = read('wbraid');
    touch.fbclid = read('fbclid');
    touch.msclkid = read('msclkid');
  } catch {
    return touch;
  }
  return touch;
}

export function isDirectVisit(touch: ClickIds, ownHosts: string[]): boolean {
  if (
    touch.utmSource ||
    touch.utmMedium ||
    touch.utmCampaign ||
    touch.gclid ||
    touch.gbraid ||
    touch.wbraid ||
    touch.fbclid ||
    touch.msclkid
  ) {
    return false;
  }
  if (!touch.referrer) return true;
  try {
    const host = new URL(touch.referrer).host.toLowerCase();
    return ownHosts.some((own) => host === own || host.endsWith(`.${own}`));
  } catch {
    return false;
  }
}

/** First touch sticks. Last touch updates only on a non-direct visit. */
export function mergeAttribution(
  previous: AttributionState | null,
  incoming: ClickIds,
  anonId: string,
  ownHosts: string[],
): AttributionState {
  if (!previous) return { anonId, first: incoming, last: incoming };
  if (isDirectVisit(incoming, ownHosts)) return { ...previous, anonId: previous.anonId || anonId };
  return { anonId: previous.anonId || anonId, first: previous.first, last: incoming };
}

export function encodeAttributionCookie(state: AttributionState): string {
  return Buffer.from(JSON.stringify(state), 'utf8').toString('base64url');
}

export function decodeAttributionCookie(value: string | undefined): AttributionState | null {
  if (!value) return null;
  try {
    const parsed = JSON.parse(Buffer.from(value, 'base64url').toString('utf8')) as AttributionState;
    if (!parsed || typeof parsed !== 'object' || !parsed.first || !parsed.last || !parsed.anonId) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

/** Meta fbc value from a captured fbclid. Not sent anywhere until the upload flag is on. */
export function fbcFromFbclid(fbclid: string, capturedAtMs: number): string {
  return `fb.1.${capturedAtMs}.${fbclid}`;
}
