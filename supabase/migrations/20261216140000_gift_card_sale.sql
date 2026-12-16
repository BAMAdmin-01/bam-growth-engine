-- BAM-issued gift cards. Urable cannot create or look up a card, so the code lives here.
ALTER TABLE gift_cards
  ADD COLUMN buyer_name text NOT NULL DEFAULT '',
  ADD COLUMN buyer_email text NOT NULL DEFAULT '',
  ADD COLUMN recipient_email text NOT NULL DEFAULT '',
  ADD COLUMN message text NOT NULL DEFAULT '',
  ADD COLUMN deliver_on date;

ALTER TABLE gift_card_ledger DROP CONSTRAINT IF EXISTS gift_card_ledger_entry_type_check;
ALTER TABLE gift_card_ledger
  ADD CONSTRAINT gift_card_ledger_entry_type_check
  CHECK (entry_type IN ('issue', 'bonus', 'redemption', 'refund', 'adjustment', 'void'));

CREATE TABLE booking_gift_flags (
  booking_id uuid PRIMARY KEY REFERENCES bookings (id),
  kind text NOT NULL CHECK (kind IN ('bam', 'urable')),
  code_mask text NOT NULL,
  stored_code text NOT NULL,
  applied_deposit_cents integer NOT NULL DEFAULT 0 CHECK (applied_deposit_cents >= 0),
  reserved_balance_cents integer NOT NULL DEFAULT 0 CHECK (reserved_balance_cents >= 0),
  card_remaining_cents integer NOT NULL DEFAULT 0 CHECK (card_remaining_cents >= 0),
  flag text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Row lock so two checkouts cannot spend the same remaining balance.
CREATE OR REPLACE FUNCTION redeem_gift_card(
  p_code_hash text,
  p_cents integer,
  p_booking_id uuid
) RETURNS jsonb
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
  rec gift_cards;
  taken integer;
BEGIN
  IF p_cents IS NULL OR p_cents <= 0 THEN
    RETURN jsonb_build_object('ok', false, 'error', 'invalid');
  END IF;
  SELECT * INTO rec FROM gift_cards WHERE code_hash = p_code_hash FOR UPDATE;
  IF NOT FOUND OR rec.status <> 'active' THEN
    RETURN jsonb_build_object('ok', false, 'error', 'not_found');
  END IF;
  taken := LEAST(rec.remaining_cents, p_cents);
  IF taken > 0 THEN
    UPDATE gift_cards SET remaining_cents = remaining_cents - taken WHERE id = rec.id;
    INSERT INTO gift_card_ledger (gift_card_id, booking_id, entry_type, amount_cents)
    VALUES (rec.id, p_booking_id, 'redemption', -taken);
  END IF;
  RETURN jsonb_build_object(
    'ok', true,
    'applied', taken,
    'remaining', rec.remaining_cents - taken
  );
END;
$$;
