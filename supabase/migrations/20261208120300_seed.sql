-- Placeholder catalog. No prices, no customers, no reviews.
-- ZIP codes are public city codes so the checker can be tried. confirmed = false (D4).

INSERT INTO size_classes (id, name, description, sort_order) VALUES
  ('car', 'Car', 'Sedans and smaller cars. Which models land here is not confirmed yet.', 1),
  ('suv', 'SUV', 'Most two-row crossovers and SUVs. The cutoff is not confirmed yet.', 2),
  ('large_suv', 'Large SUV', 'Three-row SUVs and similar. The cutoff is not confirmed yet.', 3),
  ('xl', 'XL', 'Vans and oversized vehicles. The definition is not confirmed yet.', 4)
ON CONFLICT (id) DO NOTHING;

INSERT INTO services (id, slug, name, kind, summary, bookable) VALUES
  ('20000000-0000-4000-8000-000000000001', 'essentials', 'Essentials Detail', 'package', 'A full inside-and-out visit. Inclusions are not confirmed.', true),
  ('20000000-0000-4000-8000-000000000002', 'interior', 'Interior Detail', 'package', 'Interior visit. The menu is not final.', true),
  ('20000000-0000-4000-8000-000000000003', 'exterior', 'Exterior Detail', 'package', 'Exterior visit. The steps are not final.', true),
  ('20000000-0000-4000-8000-000000000004', 'pet-hair', 'Pet hair', 'addon', 'Extra time for pet hair. Price is not set.', true),
  ('20000000-0000-4000-8000-000000000005', 'headlight-restoration', 'Headlight restoration', 'addon', 'Add-on for cloudy headlights. Price is not set.', true),
  ('20000000-0000-4000-8000-000000000006', 'stain-odor', 'Stain and odor', 'addon', 'Extra work for stains or odor. Price is not set.', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO urable_product_map (service_id, urable_product_service_id, confirmed)
SELECT id, NULL, false FROM services
ON CONFLICT (service_id) DO NOTHING;

INSERT INTO plans (id, slug, name, interval_label, amount_cents, active, notes) VALUES
  ('30000000-0000-4000-8000-000000000001', 'maintenance-biweekly', 'Maintenance, every two weeks', 'every two weeks', NULL, false, 'Price and billing system are not confirmed (D3, D12).'),
  ('30000000-0000-4000-8000-000000000002', 'maintenance-monthly', 'Maintenance, monthly', 'monthly', NULL, false, 'Price and billing system are not confirmed (D3, D12).')
ON CONFLICT (id) DO NOTHING;

INSERT INTO crews (id, name, active, notes) VALUES
  ('11111111-1111-4111-8111-111111111111', 'Placeholder crew', true, 'Van count is not confirmed (D4).')
ON CONFLICT (id) DO NOTHING;

INSERT INTO capacity_rules (crew_id, weekday, window_label, start_minute, end_minute)
SELECT
  '11111111-1111-4111-8111-111111111111',
  days.weekday,
  windows.window_label,
  windows.start_minute,
  windows.end_minute
FROM generate_series(1, 6) AS days (weekday)
CROSS JOIN (
  VALUES
    ('8:00–10:00 AM', 480, 600),
    ('10:00 AM–12:00 PM', 600, 720),
    ('1:00–3:00 PM', 780, 900),
    ('3:00–5:00 PM', 900, 1020)
) AS windows (window_label, start_minute, end_minute)
ON CONFLICT (crew_id, weekday, start_minute) DO NOTHING;

INSERT INTO service_areas (zip, city, state, zone, travel_fee_cents, active, confirmed, notes) VALUES
  ('40502', 'Lexington', 'KY', 'unconfirmed', NULL, true, false, 'Placeholder ZIP. Not a confirmed BAM service area (D4).'),
  ('40503', 'Lexington', 'KY', 'unconfirmed', NULL, true, false, 'Placeholder ZIP. Not a confirmed BAM service area (D4).'),
  ('40504', 'Lexington', 'KY', 'unconfirmed', NULL, true, false, 'Placeholder ZIP. Not a confirmed BAM service area (D4).'),
  ('40505', 'Lexington', 'KY', 'unconfirmed', NULL, true, false, 'Placeholder ZIP. Not a confirmed BAM service area (D4).'),
  ('40507', 'Lexington', 'KY', 'unconfirmed', NULL, true, false, 'Placeholder ZIP. Not a confirmed BAM service area (D4).'),
  ('40508', 'Lexington', 'KY', 'unconfirmed', NULL, true, false, 'Placeholder ZIP. Not a confirmed BAM service area (D4).'),
  ('40509', 'Lexington', 'KY', 'unconfirmed', NULL, true, false, 'Placeholder ZIP. Not a confirmed BAM service area (D4).'),
  ('40511', 'Lexington', 'KY', 'unconfirmed', NULL, true, false, 'Placeholder ZIP. Not a confirmed BAM service area (D4).'),
  ('40513', 'Lexington', 'KY', 'unconfirmed', NULL, true, false, 'Placeholder ZIP. Not a confirmed BAM service area (D4).'),
  ('40514', 'Lexington', 'KY', 'unconfirmed', NULL, true, false, 'Placeholder ZIP. Not a confirmed BAM service area (D4).'),
  ('40515', 'Lexington', 'KY', 'unconfirmed', NULL, true, false, 'Placeholder ZIP. Not a confirmed BAM service area (D4).'),
  ('40516', 'Lexington', 'KY', 'unconfirmed', NULL, true, false, 'Placeholder ZIP. Not a confirmed BAM service area (D4).'),
  ('40517', 'Lexington', 'KY', 'unconfirmed', NULL, true, false, 'Placeholder ZIP. Not a confirmed BAM service area (D4).'),
  ('40324', 'Georgetown', 'KY', 'unconfirmed', NULL, true, false, 'Placeholder ZIP. Not a confirmed BAM service area (D4).'),
  ('40356', 'Nicholasville', 'KY', 'unconfirmed', NULL, true, false, 'Placeholder ZIP. Not a confirmed BAM service area (D4).'),
  ('40475', 'Richmond', 'KY', 'unconfirmed', NULL, true, false, 'Placeholder ZIP. Not a confirmed BAM service area (D4).'),
  ('40403', 'Berea', 'KY', 'unconfirmed', NULL, true, false, 'Placeholder ZIP. Not a confirmed BAM service area (D4).'),
  ('40383', 'Versailles', 'KY', 'unconfirmed', NULL, true, false, 'Placeholder ZIP. Not a confirmed BAM service area (D4).'),
  ('40391', 'Winchester', 'KY', 'unconfirmed', NULL, true, false, 'Placeholder ZIP. Not a confirmed BAM service area (D4).'),
  ('40361', 'Paris', 'KY', 'unconfirmed', NULL, true, false, 'Placeholder ZIP. Not a confirmed BAM service area (D4).'),
  ('40390', 'Wilmore', 'KY', 'unconfirmed', NULL, true, false, 'Placeholder ZIP. Not a confirmed BAM service area (D4).'),
  ('40347', 'Midway', 'KY', 'unconfirmed', NULL, true, false, 'Placeholder ZIP. Not a confirmed BAM service area (D4).'),
  ('40601', 'Frankfort', 'KY', 'unconfirmed', NULL, true, false, 'Placeholder ZIP. Not a confirmed BAM service area (D4).')
ON CONFLICT (zip) DO NOTHING;
