import { NextResponse } from 'next/server';

/** Public NHTSA vPIC. No key. Used only to list model names. */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const make = url.searchParams.get('make')?.trim() ?? '';
  const year = url.searchParams.get('year')?.trim() ?? '';
  if (!/^\d{4}$/.test(year) || !/^[A-Za-z0-9 .&-]{2,40}$/.test(make)) {
    return NextResponse.json({ models: [] });
  }
  try {
    const upstream = await fetch(
      `https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMakeYear/make/${encodeURIComponent(make)}/modelyear/${year}?format=json`,
      { next: { revalidate: 86_400 } },
    );
    if (!upstream.ok) return NextResponse.json({ models: [] });
    const payload = (await upstream.json()) as {
      Results?: Array<{ Model_Name?: string }>;
    };
    const models = [
      ...new Set(
        (payload.Results ?? [])
          .map((row) => row.Model_Name?.trim())
          .filter((name): name is string => Boolean(name)),
      ),
    ].sort((a, b) => a.localeCompare(b));
    return NextResponse.json({ models });
  } catch {
    return NextResponse.json({ models: [] });
  }
}
