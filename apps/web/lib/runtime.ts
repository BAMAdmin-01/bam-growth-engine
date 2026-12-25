import 'server-only';
import {
  BookingEngine,
  MemoryStore,
  formatWindowLabel,
  type BookingStore,
  type SafeBooking,
} from '@bam/booking-core';
import { BUSINESS_TIME_ZONE } from '@bam/booking-core';
import {
  CREW_ID,
  depositBasisPoints,
  availabilityCapacity,
  multiVehicleDiscount,
  onlineBooking,
  policies,
  schedule,
  serviceAreaZips,
  services,
} from '@bam/db/catalog';
import { createPgStore, createPool } from '@bam/db/server';
import { dispatchOutboxItem, readFlags } from '@bam/integrations';
import { allowPlaceholderCheckout, isProduction, ownHosts } from './env';
import { createSupabaseStore, supabaseConfigured } from './supabase-store';

interface Runtime {
  engine: BookingEngine;
  store: BookingStore;
}

const globalRuntime = globalThis as { __bamRuntime?: Runtime };

function localDatabase(url: string | undefined): boolean {
  if (!url) return false;
  try {
    const host = new URL(url).hostname;
    return host === 'localhost' || host === '127.0.0.1';
  } catch {
    return false;
  }
}

function createStore(): BookingStore {
  const databaseUrl = process.env.DATABASE_URL;
  if (localDatabase(databaseUrl) && databaseUrl) {
    return createPgStore(createPool(databaseUrl));
  }
  if (supabaseConfigured()) return createSupabaseStore();
  return new MemoryStore();
}

export function getRuntime(): Runtime {
  if (!globalRuntime.__bamRuntime) {
    const store = createStore();
    const secret = process.env.BOOKING_TOKEN_SECRET || 'local-dev-only-change-me';
    if (isProduction() && (secret === 'local-dev-only-change-me' || secret.length < 32)) {
      throw new Error('Set BOOKING_TOKEN_SECRET before PRODUCTION=true');
    }
    globalRuntime.__bamRuntime = {
      store,
      engine: new BookingEngine({
        store,
        services,
        areas: serviceAreaZips,
        schedule,
        crewId: CREW_ID,
        depositBasisPoints,
        displayDepositBasisPoints: policies.depositPercent * 100,
        multiVehicleDiscountBasisPoints: multiVehicleDiscount.rateBasisPoints,
        maxOnlineVehicles: onlineBooking.maxVehicles,
        concurrentJobs: availabilityCapacity.concurrentJobs,
        production: isProduction(),
        allowPlaceholderCheckout: allowPlaceholderCheckout(),
        tokenSecret: secret,
      }),
    };
  }
  return globalRuntime.__bamRuntime;
}

export async function drainOutbox(): Promise<void> {
  const { store } = getRuntime();
  const flags = readFlags();
  const pending = await store.listPendingOutbox();
  for (const item of pending) {
    const result = dispatchOutboxItem(item, flags);
    await store.markOutbox(item.idempotencyKey, result.status, result.reason);
  }
}

export function publicBooking(booking: SafeBooking, serviceName: string) {
  return {
    bookingId: booking.id,
    status: booking.status,
    serviceName,
    sizeClassId: booking.sizeClassId,
    zip: booking.zip,
    windowStart: booking.windowStart,
    windowEnd: booking.windowEnd,
    windowLabel: formatWindowLabel(booking.windowStart, booking.windowEnd, BUSINESS_TIME_ZONE),
    depositCents: booking.depositCents,
    depositStatus: booking.depositStatus,
    placeholderDeposit: booking.placeholderDeposit,
    subtotalCents: booking.subtotalCents,
  };
}

export function serviceName(serviceId: string): string {
  return services.find((service) => service.id === serviceId)?.name ?? 'Detail';
}

export { ownHosts };
