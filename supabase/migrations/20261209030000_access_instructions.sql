-- Optional property-access note. Not returned by booking_to_json and not for analytics.
ALTER TABLE addresses
  ADD COLUMN access_instructions text NOT NULL DEFAULT '';

DROP FUNCTION IF EXISTS create_booking(
  uuid, text, text, uuid, text, timestamptz, integer,
  text, text, text, text, boolean, text, text, text, text,
  uuid, text, jsonb, integer, integer, integer, boolean, text
);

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
  p_confirmation_token_hash text,
  p_access_instructions text DEFAULT ''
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

  INSERT INTO addresses (customer_id, line1, city, zip, access_instructions)
  VALUES (v_customer, p_address_line1, p_city, p_zip, COALESCE(p_access_instructions, ''))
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
    p_subtotal_cents, p_deposit_cents, p_total_cents, p_placeholder_deposit,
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
