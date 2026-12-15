import { NextResponse } from 'next/server';
import {
  PASSENGER_TYPE_SLUGS,
  selectPassengerModels,
  type VpicModelRow,
} from '@/lib/vehicle-catalog';

const MAKE_PATTERN = /^[\p{L}\p{N} .&'(),./+-]{2,80}$/u;

/** Public NHTSA vPIC. No key. Passenger car, truck, and MPV models only. */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const make = url.searchParams.get('make')?.trim() ?? '';
  const year = url.searchParams.get('year')?.trim() ?? '';
  if (!/^\d{4}$/.test(year) || !MAKE_PATTERN.test(make)) {
    return NextResponse.json({ models: [], unavailable: true });
  }
  try {
    const settled = await Promise.allSettled(
      PASSENGER_TYPE_SLUGS.map(async (type) => {
        const upstream = await fetch(
          `https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMakeYear/make/${encodeURIComponent(make)}/modelyear/${year}/vehicletype/${type}?format=json`,
          { signal: AbortSignal.timeout(5000), next: { revalidate: 86_400 } },
        );
        if (!upstream.ok) throw new Error('nhtsa');
        const payload = (await upstream.json()) as { Results?: VpicModelRow[] };
        return payload.Results ?? [];
      }),
    );
    const rows = settled.flatMap((result) => (result.status === 'fulfilled' ? result.value : []));
    if (rows.length === 0 && settled.every((result) => result.status === 'rejected')) {
      return NextResponse.json({ models: [], unavailable: true });
    }
    return NextResponse.json({ models: selectPassengerModels(rows), unavailable: false });
  } catch {
    return NextResponse.json({ models: [], unavailable: true });
  }
}
