/**
 * Official sunset (sun center at -0.833°) from the SunCalc / NOAA geometric model.
 * No network call. Lexington uses a published city coordinate, not the routing origin.
 */

const RAD = Math.PI / 180;
const DAY_MS = 86_400_000;
const J1970 = 2440588;
const J2000 = 2451545;
const OBLIQUITY = RAD * 23.4397;
/** Official sunset: refraction and the sun's radius. */
const SUNSET_ALTITUDE = -0.833 * RAD;

function toJulian(date: Date): number {
  return date.valueOf() / DAY_MS - 0.5 + J1970;
}

function fromJulian(julian: number): Date {
  return new Date((julian + 0.5 - J1970) * DAY_MS);
}

function toDays(date: Date): number {
  return toJulian(date) - J2000;
}

function solarMeanAnomaly(days: number): number {
  return RAD * (357.5291 + 0.98560028 * days);
}

function eclipticLongitude(anomaly: number): number {
  const center =
    RAD *
    (1.9148 * Math.sin(anomaly) + 0.02 * Math.sin(2 * anomaly) + 0.0003 * Math.sin(3 * anomaly));
  const perihelion = RAD * 102.9372;
  return anomaly + center + perihelion + Math.PI;
}

function declination(longitude: number): number {
  return Math.asin(Math.sin(longitude) * Math.sin(OBLIQUITY));
}

function julianCycle(days: number, lw: number): number {
  return Math.round(days - 0.0009 - lw / (2 * Math.PI));
}

function approxTransit(hourAngle: number, lw: number, cycle: number): number {
  return 0.0009 + (hourAngle + lw) / (2 * Math.PI) + cycle;
}

function solarTransit(days: number, anomaly: number, longitude: number): number {
  return J2000 + days + 0.0053 * Math.sin(anomaly) - 0.0069 * Math.sin(2 * longitude);
}

function hourAngle(altitude: number, latitude: number, dec: number): number {
  return Math.acos(
    (Math.sin(altitude) - Math.sin(latitude) * Math.sin(dec)) /
      (Math.cos(latitude) * Math.cos(dec)),
  );
}

/** UTC instant of sunset at lat/lon for the UTC calendar day containing `date`. */
export function sunsetUtc(date: Date, latitude: number, longitude: number): Date {
  const lw = RAD * -longitude;
  const phi = RAD * latitude;
  const days = toDays(date);
  const cycle = julianCycle(days, lw);
  const noon = approxTransit(0, lw, cycle);
  const anomaly = solarMeanAnomaly(noon);
  const longitudeSun = eclipticLongitude(anomaly);
  const dec = declination(longitudeSun);
  const angle = hourAngle(SUNSET_ALTITUDE, phi, dec);
  const set = solarTransit(approxTransit(angle, lw, cycle), anomaly, longitudeSun);
  return fromJulian(set);
}

/** Minute of the local civil day, 0–1439, for sunset in `timeZone`. */
export function sunsetLocalMinute(
  civilDate: string,
  latitude: number,
  longitude: number,
  timeZone: string,
): number {
  const [year, month, day] = civilDate.split('-').map(Number);
  if (!year || !month || !day) throw new Error('bad date');
  const noonUtc = new Date(Date.UTC(year, month - 1, day, 17, 0, 0));
  const sunset = sunsetUtc(noonUtc, latitude, longitude);
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    hour: '2-digit',
    minute: '2-digit',
  }).formatToParts(sunset);
  const hour = Number(parts.find((part) => part.type === 'hour')?.value);
  const minute = Number(parts.find((part) => part.type === 'minute')?.value);
  return (hour === 24 ? 0 : hour) * 60 + minute;
}

function addCivilDays(date: string, days: number): string {
  const [year, month, day] = date.split('-').map(Number);
  const next = new Date(Date.UTC(year!, month! - 1, day! + days));
  return next.toISOString().slice(0, 10);
}

/** First and last civil dates in a year when sunset is after the threshold. */
export function sunsetAfterThresholdSpan(
  year: number,
  latitude: number,
  longitude: number,
  timeZone: string,
  thresholdMinute: number,
): { starts: string | null; ends: string | null } {
  let starts: string | null = null;
  let ends: string | null = null;
  let cursor = `${year}-01-01`;
  const last = `${year}-12-31`;
  while (cursor <= last) {
    const after = sunsetLocalMinute(cursor, latitude, longitude, timeZone) > thresholdMinute;
    if (after && !starts) starts = cursor;
    if (after) ends = cursor;
    cursor = addCivilDays(cursor, 1);
  }
  return { starts, ends };
}
