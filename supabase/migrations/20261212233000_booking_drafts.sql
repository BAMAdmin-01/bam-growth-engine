-- Saved booking progress. The resume token is stored only as a hash.
-- Access instructions and payment data do not belong in this table.

CREATE TABLE booking_drafts (
  id uuid PRIMARY KEY,
  resume_token_hash text NOT NULL UNIQUE,
  retention_until timestamptz NOT NULL,
  document jsonb NOT NULL
);

CREATE OR REPLACE FUNCTION upsert_booking_draft(
  p_id uuid,
  p_resume_token_hash text,
  p_retention_until timestamptz,
  p_document jsonb
) RETURNS void
LANGUAGE sql
SET search_path = public
AS $$
  INSERT INTO booking_drafts (id, resume_token_hash, retention_until, document)
  VALUES (p_id, p_resume_token_hash, p_retention_until, p_document)
  ON CONFLICT (id) DO UPDATE
    SET resume_token_hash = EXCLUDED.resume_token_hash,
        retention_until = EXCLUDED.retention_until,
        document = EXCLUDED.document;
$$;

CREATE OR REPLACE FUNCTION get_booking_draft_by_hash(p_resume_token_hash text)
RETURNS jsonb
LANGUAGE sql
STABLE
SET search_path = public
AS $$
  SELECT document FROM booking_drafts WHERE resume_token_hash = p_resume_token_hash;
$$;

CREATE OR REPLACE FUNCTION get_booking_draft(p_id uuid)
RETURNS jsonb
LANGUAGE sql
STABLE
SET search_path = public
AS $$
  SELECT document FROM booking_drafts WHERE id = p_id;
$$;

CREATE OR REPLACE FUNCTION delete_booking_draft(p_id uuid)
RETURNS boolean
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  DELETE FROM booking_drafts WHERE id = p_id;
  RETURN FOUND;
END;
$$;

CREATE OR REPLACE FUNCTION list_booking_drafts()
RETURNS jsonb
LANGUAGE sql
STABLE
SET search_path = public
AS $$
  SELECT COALESCE(jsonb_agg(document), '[]'::jsonb) FROM booking_drafts;
$$;
