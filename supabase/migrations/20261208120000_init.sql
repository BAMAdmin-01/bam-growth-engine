-- BAM Growth Engine schema. Local and staging only.
-- Money is integer cents. Time is timestamptz (UTC). ADR 0012.
-- Run this file first.

CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS btree_gist;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon') THEN
    CREATE ROLE anon NOLOGIN;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'authenticated') THEN
    CREATE ROLE authenticated NOLOGIN;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'service_role') THEN
    CREATE ROLE service_role NOLOGIN BYPASSRLS;
  END IF;
END $$;

CREATE TABLE customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_touch_id uuid,
  stripe_customer_id text UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE customer_contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid NOT NULL REFERENCES customers (id),
  type text NOT NULL CHECK (type IN ('email', 'phone')),
  value_normalized text NOT NULL,
  verified boolean NOT NULL DEFAULT false,
  UNIQUE (type, value_normalized)
);

CREATE TABLE consents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid NOT NULL REFERENCES customers (id),
  channel text NOT NULL CHECK (channel IN ('sms', 'email')),
  granted boolean NOT NULL,
  granted_at timestamptz,
  source text NOT NULL,
  text_version text NOT NULL
);

CREATE TABLE addresses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid NOT NULL REFERENCES customers (id),
  line1 text NOT NULL,
  city text NOT NULL,
  zip text NOT NULL,
  lat double precision,
  lng double precision,
  place_id text
);

CREATE TABLE size_classes (
  id text PRIMARY KEY,
  name text NOT NULL,
  description text NOT NULL,
  sort_order integer NOT NULL
);

CREATE TABLE vehicles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid NOT NULL REFERENCES customers (id),
  year integer,
  make text,
  model text,
  size_class_id text NOT NULL REFERENCES size_classes (id),
  vin text
);

CREATE TABLE service_areas (
  zip text PRIMARY KEY CHECK (zip ~ '^[0-9]{5}$'),
  city text NOT NULL,
  state text NOT NULL DEFAULT 'KY',
  zone text NOT NULL DEFAULT 'unconfirmed',
  travel_fee_cents integer CHECK (travel_fee_cents IS NULL OR travel_fee_cents >= 0),
  active boolean NOT NULL DEFAULT true,
  confirmed boolean NOT NULL DEFAULT false,
  notes text NOT NULL
);

CREATE TABLE services (
  id uuid PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  kind text NOT NULL CHECK (kind IN ('package', 'addon')),
  summary text NOT NULL,
  bookable boolean NOT NULL DEFAULT false,
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE prices (
  service_id uuid NOT NULL REFERENCES services (id),
  size_class_id text NOT NULL REFERENCES size_classes (id),
  amount_cents integer NOT NULL CHECK (amount_cents >= 0),
  PRIMARY KEY (service_id, size_class_id)
);

CREATE TABLE service_durations (
  service_id uuid NOT NULL REFERENCES services (id),
  size_class_id text NOT NULL REFERENCES size_classes (id),
  duration_min integer CHECK (duration_min IS NULL OR duration_min > 0),
  PRIMARY KEY (service_id, size_class_id)
);

CREATE TABLE urable_product_map (
  service_id uuid PRIMARY KEY REFERENCES services (id),
  urable_product_service_id text,
  confirmed boolean NOT NULL DEFAULT false
);

CREATE TABLE crews (
  id uuid PRIMARY KEY,
  name text NOT NULL,
  active boolean NOT NULL DEFAULT true,
  notes text NOT NULL DEFAULT ''
);

CREATE TABLE capacity_rules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  crew_id uuid NOT NULL REFERENCES crews (id),
  weekday integer NOT NULL CHECK (weekday BETWEEN 0 AND 6),
  window_label text NOT NULL,
  start_minute integer NOT NULL CHECK (start_minute >= 0 AND start_minute < 1440),
  end_minute integer NOT NULL CHECK (end_minute > start_minute AND end_minute <= 1440),
  UNIQUE (crew_id, weekday, start_minute)
);

CREATE TABLE blackouts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  crew_id uuid REFERENCES crews (id),
  starts_at timestamptz NOT NULL,
  ends_at timestamptz NOT NULL,
  reason text NOT NULL,
  CHECK (ends_at > starts_at)
);

-- Holds and bookings share one exclusion constraint. ADR 0007, amended 2026-12-08.
CREATE TABLE reservations (
  id uuid PRIMARY KEY,
  crew_id uuid NOT NULL REFERENCES crews (id),
  time_range tstzrange NOT NULL,
  status text NOT NULL CHECK (
    status IN (
      'held',
      'pending_payment',
      'confirmed',
      'scheduled',
      'completed',
      'canceled',
      'no_show',
      'expired'
    )
  ),
  session_id text NOT NULL,
  expires_at timestamptz,
  booking_id uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (lower(time_range) IS NOT NULL AND upper(time_range) IS NOT NULL),
  CONSTRAINT reservations_no_overlap EXCLUDE USING gist (
    crew_id WITH =,
    time_range WITH &&
  ) WHERE (status IN ('held', 'pending_payment', 'confirmed', 'scheduled'))
);

CREATE TABLE sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  anon_id text NOT NULL,
  landing_url text NOT NULL,
  referrer text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_term text,
  utm_content text,
  gclid text,
  gbraid text,
  wbraid text,
  fbclid text,
  fbc text,
  fbp text,
  msclkid text,
  user_agent_hash text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE touches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid REFERENCES sessions (id),
  customer_id uuid REFERENCES customers (id),
  type text NOT NULL CHECK (type IN ('first', 'last', 'assist')),
  landing_url text,
  referrer text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_term text,
  utm_content text,
  gclid text,
  gbraid text,
  wbraid text,
  fbclid text,
  msclkid text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE customers
  ADD CONSTRAINT customers_first_touch_fk FOREIGN KEY (first_touch_id) REFERENCES touches (id);

CREATE TABLE bookings (
  id uuid PRIMARY KEY,
  idempotency_key text NOT NULL UNIQUE,
  payload_hash text NOT NULL,
  customer_id uuid NOT NULL REFERENCES customers (id),
  address_id uuid REFERENCES addresses (id),
  vehicle_id uuid REFERENCES vehicles (id),
  reservation_id uuid NOT NULL UNIQUE REFERENCES reservations (id),
  crew_id uuid NOT NULL REFERENCES crews (id),
  status text NOT NULL CHECK (
    status IN ('pending_payment', 'confirmed', 'scheduled', 'completed', 'canceled', 'no_show')
  ),
  service_id uuid NOT NULL REFERENCES services (id),
  size_class_id text NOT NULL REFERENCES size_classes (id),
  zip text NOT NULL,
  subtotal_cents integer CHECK (subtotal_cents IS NULL OR subtotal_cents >= 0),
  deposit_cents integer CHECK (deposit_cents IS NULL OR deposit_cents >= 0),
  total_cents integer CHECK (total_cents IS NULL OR total_cents >= 0),
  placeholder_deposit boolean NOT NULL DEFAULT false,
  last_touch_id uuid REFERENCES touches (id),
  coupon_code text,
  confirmation_token_hash text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE reservations
  ADD CONSTRAINT reservations_booking_fk FOREIGN KEY (booking_id) REFERENCES bookings (id);

CREATE TABLE booking_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid NOT NULL REFERENCES bookings (id),
  service_id uuid NOT NULL REFERENCES services (id),
  vehicle_id uuid REFERENCES vehicles (id),
  price_cents integer CHECK (price_cents IS NULL OR price_cents >= 0)
);

CREATE TABLE payments (
  id uuid PRIMARY KEY,
  booking_id uuid REFERENCES bookings (id),
  provider text NOT NULL DEFAULT 'stripe',
  payment_intent_id text,
  charge_id text,
  payment_method_id text,
  idempotency_key text NOT NULL UNIQUE,
  kind text NOT NULL CHECK (kind IN ('deposit', 'balance', 'refund', 'gift_purchase')),
  amount_cents integer NOT NULL CHECK (amount_cents >= 0),
  status text NOT NULL CHECK (status IN ('requires_payment', 'succeeded', 'failed', 'refunded')),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (provider, payment_intent_id)
);

CREATE TABLE conversion_uploads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid NOT NULL REFERENCES bookings (id),
  platform text NOT NULL,
  event_name text NOT NULL,
  event_id text NOT NULL,
  value_cents integer,
  status text NOT NULL,
  UNIQUE (platform, event_name, booking_id)
);

CREATE TABLE plans (
  id uuid PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  interval_label text NOT NULL,
  amount_cents integer CHECK (amount_cents IS NULL OR amount_cents >= 0),
  active boolean NOT NULL DEFAULT false,
  notes text NOT NULL
);

CREATE TABLE memberships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_id uuid NOT NULL REFERENCES plans (id),
  customer_id uuid NOT NULL REFERENCES customers (id),
  vehicle_id uuid REFERENCES vehicles (id),
  status text NOT NULL,
  stripe_subscription_id text UNIQUE,
  next_service_due timestamptz
);

CREATE TABLE review_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid NOT NULL UNIQUE REFERENCES bookings (id),
  sent_at timestamptz,
  channel text,
  clicked_at timestamptz
);

CREATE TABLE referrals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  referrer_customer_id uuid REFERENCES customers (id),
  referred_customer_id uuid REFERENCES customers (id),
  credit_cents integer CHECK (credit_cents IS NULL OR credit_cents >= 0),
  status text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE gift_cards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code_hash text NOT NULL UNIQUE,
  code_last4 text NOT NULL,
  original_cents integer NOT NULL CHECK (original_cents >= 0),
  remaining_cents integer NOT NULL CHECK (
    remaining_cents >= 0 AND remaining_cents <= original_cents
  ),
  status text NOT NULL CHECK (status IN ('active', 'void', 'expired')),
  purchaser_customer_id uuid REFERENCES customers (id),
  recipient_name text,
  expires_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE gift_card_ledger (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  gift_card_id uuid NOT NULL REFERENCES gift_cards (id),
  booking_id uuid REFERENCES bookings (id),
  payment_intent_id text,
  entry_type text NOT NULL CHECK (entry_type IN ('issue', 'bonus', 'redemption', 'refund')),
  amount_cents integer NOT NULL CHECK (amount_cents <> 0),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE OR REPLACE FUNCTION prevent_gift_ledger_mutation()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  RAISE EXCEPTION 'gift_card_ledger is append-only';
END;
$$;

CREATE TRIGGER gift_card_ledger_no_update
BEFORE UPDATE OR DELETE ON gift_card_ledger
FOR EACH ROW
EXECUTE FUNCTION prevent_gift_ledger_mutation();

CREATE TABLE external_refs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type text NOT NULL,
  entity_id uuid NOT NULL,
  provider text NOT NULL,
  external_id text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (provider, entity_type, entity_id),
  UNIQUE (provider, external_id)
);

CREATE TABLE integration_outbox (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  topic text NOT NULL,
  payload jsonb NOT NULL,
  idempotency_key text NOT NULL UNIQUE,
  status text NOT NULL CHECK (status IN ('pending', 'processing', 'done', 'skipped', 'dead')),
  attempts integer NOT NULL DEFAULT 0,
  next_attempt_at timestamptz NOT NULL DEFAULT now(),
  last_error text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE webhook_inbox (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider text NOT NULL,
  event_id text NOT NULL,
  signature_ok boolean NOT NULL,
  payload jsonb NOT NULL,
  received_at timestamptz NOT NULL DEFAULT now(),
  processed_at timestamptz,
  UNIQUE (provider, event_id)
);

CREATE TABLE audit_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor text NOT NULL,
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_id text,
  at timestamptz NOT NULL DEFAULT now(),
  meta jsonb NOT NULL DEFAULT '{}'::jsonb
);

CREATE TABLE waitlist_requests (
  id uuid PRIMARY KEY,
  zip text NOT NULL,
  email_normalized text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (zip, email_normalized)
);

CREATE INDEX reservations_crew_status_idx ON reservations (crew_id, status);
CREATE INDEX bookings_customer_idx ON bookings (customer_id);
CREATE INDEX outbox_pending_idx ON integration_outbox (status, next_attempt_at);
