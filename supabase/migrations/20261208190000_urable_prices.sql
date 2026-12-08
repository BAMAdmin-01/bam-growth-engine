-- Real sizes and prices from BAM's public Urable shop, captured 2026-12-08.
-- Staging still charges a $1 test deposit in the app. These rows are the menu.

INSERT INTO size_classes (id, name, description, sort_order) VALUES
  ('car', 'Car', 'Urable size: Car. Deluxe Exterior calls this tier a sedan.', 1),
  ('suv', 'Compact/Midsize SUV', 'Urable size: Compact/Midsize SUV.', 2),
  ('truck', 'Truck', 'Urable size: Truck.', 3),
  ('large_suv', 'Large/XL SUV', 'Urable size: Large/XL SUV.', 4),
  ('large_truck', 'Large/XL Truck', 'Urable size: Large/XL Truck.', 5),
  ('minivan', 'Minivan', 'Urable size: Minivan.', 6)
ON CONFLICT (id) DO UPDATE
SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;

INSERT INTO services (id, slug, name, kind, summary, bookable) VALUES
  ('20000000-0000-4000-8000-000000000001', 'essentials', 'Essentials Detail', 'package', 'Full reset, inside and out.', true),
  ('20000000-0000-4000-8000-000000000002', 'interior', 'Essentials Interior', 'package', 'Cabin refresh without shampoo.', true),
  ('20000000-0000-4000-8000-000000000003', 'exterior', 'Deluxe Exterior', 'package', 'Hand wash and ceramic sealant.', true),
  ('20000000-0000-4000-8000-000000000004', 'pet-hair', 'Pet hair removal', 'addon', 'Pet hair add-on.', true),
  ('20000000-0000-4000-8000-000000000005', 'headlight-restoration', 'Headlight restoration', 'addon', 'Both headlights.', true),
  ('20000000-0000-4000-8000-000000000006', 'stain-odor', 'Stain removal', 'addon', 'Targeted stain work.', true),
  ('20000000-0000-4000-8000-000000000007', 'deluxe', 'Deluxe Detail', 'package', 'Full detail plus sealant.', true),
  ('20000000-0000-4000-8000-000000000008', 'bam-detail', 'BAM Detail', 'package', 'Full detail plus machine polish.', true),
  ('20000000-0000-4000-8000-000000000009', 'interior-deluxe', 'Deluxe Interior', 'package', 'Interior with shampoo.', true),
  ('20000000-0000-4000-8000-000000000010', 'bam-exterior', 'BAM Exterior', 'package', 'Exterior with machine polish.', true),
  ('20000000-0000-4000-8000-000000000011', 'ceramic-sealant', 'Ceramic sealant', 'addon', 'Add-on sealant.', true),
  ('20000000-0000-4000-8000-000000000012', 'hot-mess', 'Hot mess', 'addon', 'Small extra mess.', true),
  ('20000000-0000-4000-8000-000000000013', 'its-wrecked', 'It''s wrecked', 'addon', 'Heavy interior mess.', true),
  ('20000000-0000-4000-8000-000000000014', 'shampooing', 'Shampooing', 'addon', 'Shampoo add-on.', true),
  ('20000000-0000-4000-8000-000000000015', 'air-purification', 'Interior air purification', 'addon', 'Odor treatment.', true),
  ('20000000-0000-4000-8000-000000000016', 'leather-conditioning', 'Leather conditioning', 'addon', 'Leather conditioner.', true),
  ('20000000-0000-4000-8000-000000000017', 'uv-dressing', 'Interior dressing and UV protectant', 'addon', 'Interior dressing.', true),
  ('20000000-0000-4000-8000-000000000018', 'truck-bed', 'Truck bed cleaning', 'addon', 'Truck bed only.', true)
ON CONFLICT (id) DO UPDATE
SET slug = EXCLUDED.slug, name = EXCLUDED.name, kind = EXCLUDED.kind, summary = EXCLUDED.summary, bookable = EXCLUDED.bookable;

INSERT INTO prices (service_id, size_class_id, amount_cents) VALUES
  ('20000000-0000-4000-8000-000000000001', 'car', 24900),
  ('20000000-0000-4000-8000-000000000001', 'suv', 26900),
  ('20000000-0000-4000-8000-000000000001', 'truck', 26900),
  ('20000000-0000-4000-8000-000000000001', 'large_suv', 28900),
  ('20000000-0000-4000-8000-000000000001', 'large_truck', 28900),
  ('20000000-0000-4000-8000-000000000001', 'minivan', 29900),
  ('20000000-0000-4000-8000-000000000007', 'car', 31900),
  ('20000000-0000-4000-8000-000000000007', 'suv', 33900),
  ('20000000-0000-4000-8000-000000000007', 'truck', 33900),
  ('20000000-0000-4000-8000-000000000007', 'large_suv', 35900),
  ('20000000-0000-4000-8000-000000000007', 'large_truck', 35900),
  ('20000000-0000-4000-8000-000000000007', 'minivan', 37900),
  ('20000000-0000-4000-8000-000000000008', 'car', 44900),
  ('20000000-0000-4000-8000-000000000008', 'suv', 49900),
  ('20000000-0000-4000-8000-000000000008', 'truck', 49900),
  ('20000000-0000-4000-8000-000000000008', 'large_suv', 54900),
  ('20000000-0000-4000-8000-000000000008', 'large_truck', 54900),
  ('20000000-0000-4000-8000-000000000008', 'minivan', 59900),
  ('20000000-0000-4000-8000-000000000002', 'car', 17900),
  ('20000000-0000-4000-8000-000000000002', 'suv', 19900),
  ('20000000-0000-4000-8000-000000000002', 'truck', 19900),
  ('20000000-0000-4000-8000-000000000002', 'large_suv', 22900),
  ('20000000-0000-4000-8000-000000000002', 'large_truck', 22900),
  ('20000000-0000-4000-8000-000000000002', 'minivan', 24900),
  ('20000000-0000-4000-8000-000000000009', 'car', 24900),
  ('20000000-0000-4000-8000-000000000009', 'suv', 26900),
  ('20000000-0000-4000-8000-000000000009', 'truck', 26900),
  ('20000000-0000-4000-8000-000000000009', 'large_suv', 29900),
  ('20000000-0000-4000-8000-000000000009', 'large_truck', 29900),
  ('20000000-0000-4000-8000-000000000009', 'minivan', 32900),
  ('20000000-0000-4000-8000-000000000003', 'car', 19900),
  ('20000000-0000-4000-8000-000000000003', 'suv', 20900),
  ('20000000-0000-4000-8000-000000000003', 'truck', 21900),
  ('20000000-0000-4000-8000-000000000003', 'large_suv', 22900),
  ('20000000-0000-4000-8000-000000000003', 'large_truck', 22900),
  ('20000000-0000-4000-8000-000000000003', 'minivan', 23900),
  ('20000000-0000-4000-8000-000000000010', 'car', 39900),
  ('20000000-0000-4000-8000-000000000010', 'suv', 41900),
  ('20000000-0000-4000-8000-000000000010', 'truck', 44900),
  ('20000000-0000-4000-8000-000000000010', 'large_suv', 47900),
  ('20000000-0000-4000-8000-000000000010', 'large_truck', 47900),
  ('20000000-0000-4000-8000-000000000010', 'minivan', 47900)
ON CONFLICT (service_id, size_class_id) DO UPDATE SET amount_cents = EXCLUDED.amount_cents;

INSERT INTO prices (service_id, size_class_id, amount_cents)
SELECT s.id, sz.id, v.cents
FROM (VALUES
  ('20000000-0000-4000-8000-000000000004', 5000),
  ('20000000-0000-4000-8000-000000000005', 9900),
  ('20000000-0000-4000-8000-000000000006', 9900),
  ('20000000-0000-4000-8000-000000000011', 4000),
  ('20000000-0000-4000-8000-000000000012', 3500),
  ('20000000-0000-4000-8000-000000000013', 7500),
  ('20000000-0000-4000-8000-000000000014', 6500),
  ('20000000-0000-4000-8000-000000000015', 9900),
  ('20000000-0000-4000-8000-000000000016', 5000),
  ('20000000-0000-4000-8000-000000000017', 3500),
  ('20000000-0000-4000-8000-000000000018', 7500)
) AS v(service_id, cents)
JOIN services s ON s.id = v.service_id::uuid
CROSS JOIN size_classes sz
ON CONFLICT (service_id, size_class_id) DO UPDATE SET amount_cents = EXCLUDED.amount_cents;

UPDATE plans SET amount_cents = 9900, name = 'Bi-weekly maintenance', notes = 'Published on the current website as a starting price. Not listed by vehicle size in the Urable shop. Not sold online in this build.'
WHERE slug = 'maintenance-biweekly';
UPDATE plans SET amount_cents = 14900, name = 'Monthly maintenance', notes = 'Published on the current website as a starting price. Not listed by vehicle size in the Urable shop. Not sold online in this build.'
WHERE slug = 'maintenance-monthly';
