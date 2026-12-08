-- Atomic booking operations. Service role only, except record_session.
-- These mirror packages/booking-core MemoryStore. ADR 0005, 0006, 0007.

CREATE OR REPLACE FUNCTION expire_elapsed_holds(p_now timestamptz)
RETURNS void
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  UPDATE reservations
  SET status = 'expired'
  WHERE status IN ('held', 'pending_payment')
    AND expires_at IS NOT NULL
    AND expires_at <= p_now;
END;
$$;

CREATE OR REPLACE FUNCTION reservation_json(rec reservations)
RETURNS jsonb
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT jsonb_build_object(
    'id', rec.id,
    'crewId', rec.crew_id,
    'start', lower(rec.time_range),
    'end', upper(rec.time_range),
    'status', rec.status,
    'sessionId', rec.session_id,
    'expiresAt', rec.expires_at,
    'bookingId', rec.booking_id
  );
$$;

CREATE OR REPLACE FUNCTION create_hold(
  p_id uuid,
  p_crew_id uuid,
  p_start timestamptz,
  p_end timestamptz,
  p_session_id text,
  p_now timestamptz,
  p_ttl_minutes integer
) RETURNS jsonb
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
  rec reservations;
BEGIN
  IF p_end <= p_start THEN
    RETURN jsonb_build_object('ok', false, 'error', 'invalid_window');
  END IF;
  PERFORM expire_elapsed_holds(p_now);
  INSERT INTO reservations (id, crew_id, time_range, status, session_id, expires_at)
  VALUES (
    p_id,
    p_crew_id,
    tstzrange(p_start, p_end, '[)'),
    'held',
    p_session_id,
    p_now + make_interval(mins => p_ttl_minutes)
  )
  RETURNING * INTO rec;
  RETURN jsonb_build_object('ok', true, 'hold', reservation_json(rec));
EXCEPTION
  WHEN exclusion_violation THEN
    RETURN jsonb_build_object('ok', false, 'error', 'overlap');
END;
$$;

CREATE OR REPLACE FUNCTION release_hold(
  p_id uuid,
  p_session_id text,
  p_now timestamptz
) RETURNS boolean
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
  updated integer;
BEGIN
  UPDATE reservations
  SET status = 'expired', expires_at = p_now
  WHERE id = p_id
    AND session_id = p_session_id
    AND status = 'held';
  GET DIAGNOSTICS updated = ROW_COUNT;
  RETURN updated = 1;
END;
$$;

CREATE OR REPLACE FUNCTION list_blocking_reservations(
  p_crew_id uuid,
  p_from timestamptz,
  p_to timestamptz
) RETURNS jsonb
LANGUAGE sql
STABLE
SET search_path = public
AS $$
  SELECT COALESCE(
    jsonb_agg(reservation_json(reservations)),
    '[]'::jsonb
  )
  FROM reservations
  WHERE crew_id = p_crew_id
    AND status IN ('held', 'pending_payment', 'confirmed', 'scheduled')
    AND time_range && tstzrange(p_from, p_to, '[)');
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

CREATE OR REPLACE FUNCTION create_booking(
  p_booking_id uuid,
  p_idempotency_key text,
  p_payload_hash text,
  p_hold_id uuid,
  p_session_id text,
  p_now timestamptz,
  p_ttl_minutes integer,
  p_first_name text,
  p_last_name text,
  p_email text,
  p_phone text,
  p_sms_consent boolean,
  p_sms_text_version text,
  p_address_line1 text,
  p_city text,
  p_zip text,
  p_service_id uuid,
  p_size_class_id text,
  p_addon_ids jsonb,
  p_subtotal_cents integer,
  p_deposit_cents integer,
  p_total_cents integer,
  p_placeholder_deposit boolean,
  p_confirmation_token_hash text
) RETURNS jsonb
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
  existing bookings;
  hold reservations;
  email_customer uuid;
  phone_customer uuid;
  v_customer uuid;
  address_id uuid;
  vehicle_id uuid;
BEGIN
  SELECT * INTO existing FROM bookings WHERE idempotency_key = p_idempotency_key;
  IF FOUND THEN
    IF existing.payload_hash <> p_payload_hash THEN
      RETURN jsonb_build_object('ok', false, 'error', 'idempotency_mismatch');
    END IF;
    RETURN jsonb_build_object(
      'ok', true,
      'reused', true,
      'booking', booking_to_json(existing.id)
    );
  END IF;

  PERFORM expire_elapsed_holds(p_now);

  SELECT * INTO hold FROM reservations WHERE id = p_hold_id FOR UPDATE;
  IF NOT FOUND OR hold.session_id <> p_session_id THEN
    RETURN jsonb_build_object('ok', false, 'error', 'hold_missing');
  END IF;
  IF hold.expires_at IS NOT NULL AND hold.expires_at <= p_now THEN
    UPDATE reservations SET status = 'expired' WHERE id = hold.id;
    RETURN jsonb_build_object('ok', false, 'error', 'hold_expired');
  END IF;
  IF hold.status <> 'held' THEN
    RETURN jsonb_build_object('ok', false, 'error', 'hold_not_active');
  END IF;

  SELECT customer_id INTO email_customer
  FROM customer_contacts
  WHERE type = 'email' AND value_normalized = p_email;
  SELECT customer_id INTO phone_customer
  FROM customer_contacts
  WHERE type = 'phone' AND value_normalized = p_phone;
  IF email_customer IS NOT NULL AND phone_customer IS NOT NULL AND email_customer <> phone_customer THEN
    RETURN jsonb_build_object('ok', false, 'error', 'customer_conflict');
  END IF;

  v_customer := COALESCE(email_customer, phone_customer, gen_random_uuid());
  IF email_customer IS NULL AND phone_customer IS NULL THEN
    INSERT INTO customers (id) VALUES (v_customer);
  END IF;
  INSERT INTO customer_contacts (customer_id, type, value_normalized)
  VALUES (v_customer, 'email', p_email)
  ON CONFLICT (type, value_normalized) DO NOTHING;
  INSERT INTO customer_contacts (customer_id, type, value_normalized)
  VALUES (v_customer, 'phone', p_phone)
  ON CONFLICT (type, value_normalized) DO NOTHING;

  IF p_sms_consent THEN
    INSERT INTO consents (customer_id, channel, granted, granted_at, source, text_version)
    VALUES (v_customer, 'sms', true, p_now, 'booking', p_sms_text_version);
  END IF;

  INSERT INTO addresses (customer_id, line1, city, zip)
  VALUES (v_customer, p_address_line1, p_city, p_zip)
  RETURNING id INTO address_id;

  INSERT INTO vehicles (customer_id, size_class_id)
  VALUES (v_customer, p_size_class_id)
  RETURNING id INTO vehicle_id;

  INSERT INTO bookings (
    id, idempotency_key, payload_hash, customer_id, address_id, vehicle_id,
    reservation_id, crew_id, status, service_id, size_class_id, zip,
    subtotal_cents, deposit_cents, total_cents, placeholder_deposit,
    confirmation_token_hash
  )
  VALUES (
    p_booking_id, p_idempotency_key, p_payload_hash, v_customer, address_id, vehicle_id,
    hold.id, hold.crew_id, 'pending_payment', p_service_id, p_size_class_id, p_zip,
    p_subtotal_cents, p_deposit_cents, p_total_cents,     p_placeholder_deposit,
    p_confirmation_token_hash
  );

  UPDATE reservations
  SET status = 'pending_payment',
      booking_id = p_booking_id,
      expires_at = p_now + make_interval(mins => p_ttl_minutes)
  WHERE id = hold.id;

  INSERT INTO booking_items (booking_id, service_id, vehicle_id, price_cents)
  VALUES (p_booking_id, p_service_id, vehicle_id, p_subtotal_cents);

  INSERT INTO booking_items (booking_id, service_id, vehicle_id, price_cents)
  SELECT p_booking_id, value::uuid, vehicle_id, NULL
  FROM jsonb_array_elements_text(COALESCE(p_addon_ids, '[]'::jsonb)) AS value;

  RETURN jsonb_build_object(
    'ok', true,
    'reused', false,
    'booking', booking_to_json(p_booking_id)
  );
EXCEPTION
  WHEN unique_violation THEN
    SELECT * INTO existing FROM bookings WHERE idempotency_key = p_idempotency_key;
    IF FOUND AND existing.payload_hash = p_payload_hash THEN
      RETURN jsonb_build_object('ok', true, 'reused', true, 'booking', booking_to_json(existing.id));
    END IF;
    RETURN jsonb_build_object('ok', false, 'error', 'idempotency_mismatch');
END;
$$;

CREATE OR REPLACE FUNCTION record_deposit(
  p_payment_id uuid,
  p_booking_id uuid,
  p_idempotency_key text,
  p_payment_intent_id text,
  p_amount_cents integer
) RETURNS jsonb
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
  existing payments;
  booking_exists boolean;
BEGIN
  SELECT EXISTS(SELECT 1 FROM bookings WHERE id = p_booking_id) INTO booking_exists;
  IF NOT booking_exists THEN
    RETURN jsonb_build_object('ok', false, 'error', 'not_found');
  END IF;

  SELECT * INTO existing FROM payments WHERE idempotency_key = p_idempotency_key;
  IF FOUND THEN
    IF existing.amount_cents <> p_amount_cents OR existing.booking_id <> p_booking_id THEN
      RETURN jsonb_build_object('ok', false, 'error', 'amount_mismatch');
    END IF;
    RETURN jsonb_build_object(
      'ok', true,
      'reused', true,
      'payment', jsonb_build_object(
        'id', existing.id,
        'bookingId', existing.booking_id,
        'provider', existing.provider,
        'paymentIntentId', existing.payment_intent_id,
        'idempotencyKey', existing.idempotency_key,
        'kind', existing.kind,
        'amountCents', existing.amount_cents,
        'status', existing.status,
        'setupFutureUsage', true
      )
    );
  END IF;

  INSERT INTO payments (
    id, booking_id, provider, payment_intent_id, idempotency_key, kind, amount_cents, status
  )
  VALUES (
    p_payment_id, p_booking_id, 'stripe', p_payment_intent_id, p_idempotency_key,
    'deposit', p_amount_cents, 'requires_payment'
  )
  RETURNING * INTO existing;

  RETURN jsonb_build_object(
    'ok', true,
    'reused', false,
    'payment', jsonb_build_object(
      'id', existing.id,
      'bookingId', existing.booking_id,
      'provider', existing.provider,
      'paymentIntentId', existing.payment_intent_id,
      'idempotencyKey', existing.idempotency_key,
      'kind', existing.kind,
      'amountCents', existing.amount_cents,
      'status', existing.status,
      'setupFutureUsage', true
    )
  );
EXCEPTION
  WHEN unique_violation THEN
    SELECT * INTO existing FROM payments WHERE idempotency_key = p_idempotency_key;
    IF FOUND AND existing.amount_cents = p_amount_cents AND existing.booking_id = p_booking_id THEN
      RETURN jsonb_build_object(
        'ok', true,
        'reused', true,
        'payment', jsonb_build_object(
          'id', existing.id,
          'bookingId', existing.booking_id,
          'provider', existing.provider,
          'paymentIntentId', existing.payment_intent_id,
          'idempotencyKey', existing.idempotency_key,
          'kind', existing.kind,
          'amountCents', existing.amount_cents,
          'status', existing.status,
          'setupFutureUsage', true
        )
      );
    END IF;
    RETURN jsonb_build_object('ok', false, 'error', 'amount_mismatch');
END;
$$;

CREATE OR REPLACE FUNCTION enqueue_booking_outbox(p_booking_id uuid)
RETURNS void
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
  cust uuid;
  deposit integer;
BEGIN
  SELECT customer_id, deposit_cents INTO cust, deposit FROM bookings WHERE id = p_booking_id;
  INSERT INTO integration_outbox (topic, payload, idempotency_key, status)
  VALUES
    (
      'urable.create_job',
      jsonb_build_object('bookingId', p_booking_id, 'customerId', cust),
      'urable.create_job:' || p_booking_id::text,
      'pending'
    ),
    (
      'ghl.upsert_contact',
      jsonb_build_object('bookingId', p_booking_id, 'customerId', cust),
      'ghl.upsert_contact:' || p_booking_id::text,
      'pending'
    ),
    (
      'conversions.purchase',
      jsonb_build_object(
        'bookingId', p_booking_id,
        'valueCents', deposit,
        'currency', 'usd',
        'eventId', p_booking_id
      ),
      'conversions.purchase:' || p_booking_id::text,
      'pending'
    )
  ON CONFLICT (idempotency_key) DO NOTHING;
END;
$$;

CREATE OR REPLACE FUNCTION ingest_stripe_event(
  p_event_id text,
  p_type text,
  p_payment_intent_id text,
  p_amount_cents integer,
  p_now timestamptz
) RETURNS jsonb
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
  inserted uuid;
  pay payments;
  booking_row bookings;
BEGIN
  INSERT INTO webhook_inbox (provider, event_id, signature_ok, payload, received_at)
  VALUES (
    'stripe',
    p_event_id,
    true,
    jsonb_build_object('type', p_type, 'paymentIntentId', p_payment_intent_id),
    p_now
  )
  ON CONFLICT (provider, event_id) DO NOTHING
  RETURNING id INTO inserted;

  IF inserted IS NULL THEN
    RETURN jsonb_build_object('duplicate', true, 'applied', false, 'bookingId', NULL);
  END IF;

  IF p_payment_intent_id IS NULL THEN
    UPDATE webhook_inbox SET processed_at = p_now WHERE id = inserted;
    RETURN jsonb_build_object('duplicate', false, 'applied', false, 'bookingId', NULL);
  END IF;

  SELECT * INTO pay
  FROM payments
  WHERE provider = 'stripe' AND payment_intent_id = p_payment_intent_id
  ORDER BY created_at DESC
  LIMIT 1;

  IF NOT FOUND THEN
    UPDATE webhook_inbox SET processed_at = p_now WHERE id = inserted;
    RETURN jsonb_build_object('duplicate', false, 'applied', false, 'bookingId', NULL);
  END IF;

  SELECT * INTO booking_row FROM bookings WHERE id = pay.booking_id;

  IF p_type = 'payment_intent.succeeded' THEN
    IF p_amount_cents IS NOT NULL AND p_amount_cents <> pay.amount_cents THEN
      UPDATE webhook_inbox SET processed_at = p_now WHERE id = inserted;
      RETURN jsonb_build_object('duplicate', false, 'applied', false, 'bookingId', booking_row.id);
    END IF;
    IF pay.status <> 'succeeded' THEN
      UPDATE payments SET status = 'succeeded' WHERE id = pay.id;
      UPDATE bookings SET status = 'confirmed' WHERE id = booking_row.id;
      UPDATE reservations
      SET status = 'confirmed', expires_at = NULL
      WHERE id = booking_row.reservation_id;
      PERFORM enqueue_booking_outbox(booking_row.id);
      INSERT INTO audit_log (actor, action, entity_type, entity_id)
      VALUES ('system', 'booking.confirmed', 'booking', booking_row.id::text);
    END IF;
    UPDATE webhook_inbox SET processed_at = p_now WHERE id = inserted;
    RETURN jsonb_build_object('duplicate', false, 'applied', true, 'bookingId', booking_row.id);
  ELSIF p_type = 'payment_intent.payment_failed' THEN
    UPDATE payments SET status = 'failed' WHERE id = pay.id;
    UPDATE webhook_inbox SET processed_at = p_now WHERE id = inserted;
    RETURN jsonb_build_object('duplicate', false, 'applied', true, 'bookingId', booking_row.id);
  ELSIF p_type = 'charge.refunded' THEN
    UPDATE payments SET status = 'refunded' WHERE id = pay.id;
    UPDATE webhook_inbox SET processed_at = p_now WHERE id = inserted;
    RETURN jsonb_build_object('duplicate', false, 'applied', true, 'bookingId', booking_row.id);
  END IF;

  UPDATE webhook_inbox SET processed_at = p_now WHERE id = inserted;
  RETURN jsonb_build_object('duplicate', false, 'applied', false, 'bookingId', booking_row.id);
END;
$$;

CREATE OR REPLACE FUNCTION get_booking(p_id uuid)
RETURNS jsonb
LANGUAGE sql
STABLE
SET search_path = public
AS $$
  SELECT booking_to_json(p_id);
$$;

CREATE OR REPLACE FUNCTION customer_email(p_customer_id uuid)
RETURNS text
LANGUAGE sql
STABLE
SET search_path = public
AS $$
  SELECT value_normalized
  FROM customer_contacts
  WHERE customer_id = p_customer_id AND type = 'email'
  LIMIT 1;
$$;

CREATE OR REPLACE FUNCTION list_pending_outbox()
RETURNS jsonb
LANGUAGE sql
STABLE
SET search_path = public
AS $$
  SELECT COALESCE(
    jsonb_agg(
      jsonb_build_object(
        'id', id,
        'topic', topic,
        'payload', payload,
        'idempotencyKey', idempotency_key,
        'status', status,
        'attempts', attempts,
        'lastError', last_error
      )
    ),
    '[]'::jsonb
  )
  FROM integration_outbox
  WHERE status = 'pending';
$$;

CREATE OR REPLACE FUNCTION mark_outbox(
  p_idempotency_key text,
  p_status text,
  p_last_error text
) RETURNS void
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  UPDATE integration_outbox
  SET status = p_status,
      attempts = attempts + 1,
      last_error = p_last_error
  WHERE idempotency_key = p_idempotency_key;
END;
$$;

CREATE OR REPLACE FUNCTION set_stripe_customer_id(
  p_customer_id uuid,
  p_stripe_customer_id text
) RETURNS void
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  UPDATE customers
  SET stripe_customer_id = p_stripe_customer_id
  WHERE id = p_customer_id
    AND stripe_customer_id IS NULL;
END;
$$;

CREATE OR REPLACE FUNCTION get_stripe_customer_id(p_customer_id uuid)
RETURNS text
LANGUAGE sql
STABLE
SET search_path = public
AS $$
  SELECT stripe_customer_id FROM customers WHERE id = p_customer_id;
$$;

CREATE OR REPLACE FUNCTION add_waitlist(
  p_id uuid,
  p_zip text,
  p_email text,
  p_now timestamptz
) RETURNS jsonb
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
  inserted integer;
BEGIN
  INSERT INTO waitlist_requests (id, zip, email_normalized, created_at)
  VALUES (p_id, p_zip, p_email, p_now)
  ON CONFLICT (zip, email_normalized) DO NOTHING;
  GET DIAGNOSTICS inserted = ROW_COUNT;
  RETURN jsonb_build_object('created', inserted = 1);
END;
$$;

CREATE OR REPLACE FUNCTION record_session(
  p_id uuid,
  p_anon_id text,
  p_landing_url text,
  p_referrer text,
  p_utm_source text,
  p_utm_medium text,
  p_utm_campaign text,
  p_utm_term text,
  p_utm_content text,
  p_gclid text,
  p_gbraid text,
  p_wbraid text,
  p_fbclid text,
  p_msclkid text,
  p_user_agent_hash text
) RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF p_anon_id IS NULL OR length(p_anon_id) > 80 OR length(p_landing_url) > 1000 THEN
    RAISE EXCEPTION 'invalid session';
  END IF;
  INSERT INTO sessions (
    id, anon_id, landing_url, referrer, utm_source, utm_medium, utm_campaign,
    utm_term, utm_content, gclid, gbraid, wbraid, fbclid, msclkid, user_agent_hash
  )
  VALUES (
    p_id, p_anon_id, p_landing_url, left(p_referrer, 1000), left(p_utm_source, 200),
    left(p_utm_medium, 200), left(p_utm_campaign, 200), left(p_utm_term, 200),
    left(p_utm_content, 200), left(p_gclid, 200), left(p_gbraid, 200), left(p_wbraid, 200),
    left(p_fbclid, 200), left(p_msclkid, 200), left(p_user_agent_hash, 128)
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN p_id;
END;
$$;
