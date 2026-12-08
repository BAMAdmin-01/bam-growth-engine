import { NextResponse } from 'next/server';
import { readFlags, publishableMode, stripeMode } from '@bam/integrations';
import { isProduction } from '@/lib/env';
import { supabaseConfigured } from '@/lib/supabase-store';

function databaseMode(): 'memory' | 'local-postgres' | 'supabase' {
  const url = process.env.DATABASE_URL;
  if (url) {
    try {
      const host = new URL(url).hostname;
      if (host === 'localhost' || host === '127.0.0.1') return 'local-postgres';
    } catch {
      return 'memory';
    }
  }
  return supabaseConfigured() ? 'supabase' : 'memory';
}

export async function GET() {
  const flags = readFlags();
  return NextResponse.json({
    ok: true,
    environment: process.env.NEXT_PUBLIC_ENVIRONMENT || 'local',
    indexing: isProduction(),
    payments: stripeMode(process.env.STRIPE_SECRET_KEY),
    publishable: publishableMode(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY),
    database: databaseMode(),
    integrations: {
      urable: flags.urableWriteEnabled ? 'flag_on_stubbed' : 'off',
      goHighLevel: flags.ghlWriteEnabled ? 'flag_on_stubbed' : 'off',
      quickBooks: flags.qboWriteEnabled ? 'flag_on_stubbed' : 'off',
      googleAds: flags.googleAdsUploadEnabled ? 'flag_on_stubbed' : 'off',
      meta: flags.metaCapiEnabled ? 'flag_on_stubbed' : 'off',
      ga4: flags.ga4MpEnabled ? 'flag_on_stubbed' : 'off',
    },
  });
}
