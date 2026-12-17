-- Releasing a Pay-step hold frees the slot and cancels an unpaid booking.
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
    AND status IN ('held', 'pending_payment');
  GET DIAGNOSTICS updated = ROW_COUNT;
  IF updated = 1 THEN
    UPDATE bookings
    SET status = 'canceled'
    WHERE reservation_id = p_id
      AND status = 'pending_payment';
  END IF;
  RETURN updated = 1;
END;
$$;
