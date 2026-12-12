-- Priced vehicles for one visit. The highest-priced vehicle is full price.
-- Totals are written by the server after it recomputes the catalog quote.

ALTER TABLE bookings
  ADD COLUMN vehicles jsonb NOT NULL DEFAULT '[]'::jsonb;

CREATE OR REPLACE FUNCTION set_booking_vehicles(p_id uuid, p_vehicles jsonb)
RETURNS void
LANGUAGE sql
SET search_path = public
AS $$
  UPDATE bookings
  SET vehicles = COALESCE(p_vehicles, '[]'::jsonb)
  WHERE id = p_id;
$$;

CREATE OR REPLACE FUNCTION booking_to_json(p_id uuid)
RETURNS jsonb
LANGUAGE sql
STABLE
SET search_path = public
AS $$
  SELECT jsonb_build_object(
    'id', b.id,
    'idempotencyKey', b.idempotency_key,
    'payloadHash', b.payload_hash,
    'customerId', b.customer_id,
    'reservationId', b.reservation_id,
    'status', b.status,
    'serviceId', b.service_id,
    'sizeClassId', b.size_class_id,
    'addonIds', COALESCE(
      (
        SELECT jsonb_agg(bi.service_id)
        FROM booking_items bi
        WHERE bi.booking_id = b.id
          AND bi.service_id <> b.service_id
      ),
      '[]'::jsonb
    ),
    'vehicles', COALESCE(b.vehicles, '[]'::jsonb),
    'zip', b.zip,
    'subtotalCents', b.subtotal_cents,
    'depositCents', b.deposit_cents,
    'totalCents', b.total_cents,
    'placeholderDeposit', b.placeholder_deposit,
    'confirmationTokenHash', b.confirmation_token_hash,
    'windowStart', lower(r.time_range),
    'windowEnd', upper(r.time_range),
    'depositStatus', (
      SELECT p.status
      FROM payments p
      WHERE p.booking_id = b.id AND p.kind = 'deposit'
      ORDER BY p.created_at DESC
      LIMIT 1
    ),
    'paymentIntentId', (
      SELECT p.payment_intent_id
      FROM payments p
      WHERE p.booking_id = b.id AND p.kind = 'deposit'
      ORDER BY p.created_at DESC
      LIMIT 1
    ),
    'firstTouch', NULL,
    'lastTouch', NULL
  )
  FROM bookings b
  JOIN reservations r ON r.id = b.reservation_id
  WHERE b.id = p_id;
$$;
