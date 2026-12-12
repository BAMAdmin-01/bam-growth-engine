import { zipNeedsManualReview } from '@bam/booking-core/travel';
import { createRoadRoutingProvider, resolveTravelFeeForAddress } from '@bam/booking-core/routing';
import { assessTravel } from '@bam/booking-core/travel';
import { mileagePolicyForZip, travelConfig } from '@bam/db/catalog';
import { travelOrigin } from '@bam/db/travel-origin';

/** Server-side fee. The browser estimate is not the charge. */
export async function validateTravelFee(input: {
  addressLine1: string;
  city: string;
  zip: string;
}) {
  const preliminary = assessTravel(input.zip, travelConfig);
  const row = travelConfig.zips?.find((item) => item.zip === input.zip.trim());
  return resolveTravelFeeForAddress({
    addressLine1: input.addressLine1,
    city: input.city,
    region: 'KY',
    zip: input.zip,
    zones: travelConfig.zones,
    origin: { lat: travelOrigin.lat, lon: travelOrigin.lon },
    provider: createRoadRoutingProvider(),
    preliminary,
    policy: mileagePolicyForZip(input.zip.trim()),
    forceManualReview: row ? zipNeedsManualReview(row) : false,
    timeoutMs: 4000,
  });
}
