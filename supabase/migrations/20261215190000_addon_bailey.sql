-- Bailey, 2026-12-15. Hot Mess! is $40. It's Wrecked! is no longer offered.
UPDATE prices
SET amount_cents = 4000
WHERE service_id = '20000000-0000-4000-8000-000000000012';

UPDATE services
SET bookable = false, active = false, summary = 'Removed 2026-12-15.'
WHERE slug = 'its-wrecked';
