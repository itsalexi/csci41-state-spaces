INSERT INTO building (building_name, street_address, city) VALUES
  ('Revana Peak',     '81st Street, 3rd District',      'Metro City'),
  ('Mavia Center',    'Maker Street, 4th District',     'Metro City'),
  ('Solace Tower',    '12 Harbor Road, 1st District',   'Metro City'),
  ('Kalinaw Hub',     '5 Acacia Avenue, 2nd District',  'Metro City'),
  ('Northgate Plaza', '300 North Avenue, 5th District', 'Metro City');

INSERT INTO agent (agent_last_name, agent_first_name, building_id) VALUES
  ('Mendoza', 'Luke',    1),
  ('Zamora',  'Giulio',  1),
  ('Miller',  'Rebecca', 2),
  ('Santos',  'Paolo',   3),
  ('Cruz',    'Andrea',  4),
  ('Tan',     'Marco',   5);

INSERT INTO venue (venue_name, venue_type, floor_no, floor_area, capacity, agent_id) VALUES
  ('Agila Room',              'Meeting room',          '6F', 30,  22,  1),
  ('Lumina Workstation',      'Computer workstations', '5F', 156, 50,  1),
  ('White Table Pantry',      'Pantry',                '5F', 82,  59,  1),
  ('Maestro Cuisina',         'Banquet hall',          'GF', 210, 80,  2),
  ('Lancasteria Study Halls', 'Study area',            '2F', 40,  10,  3),
  ('Harbor Conference Hall',  'Conference hall',       '3F', 180, 120, 4),
  ('Acacia Office Suite',     'Office space',          '4F', 65,  12,  5),
  ('Northgate Study Nook',    'Study area',            '2F', 35,  8,   6);

INSERT INTO amenity (amenity_type, description) VALUES
  ('LCD TV',         '45" widescreen Samsung LCD TV'),
  ('Table',          '8ft x 3ft wooden table with glass top'),
  ('Chair',          'Micaiah C33 office chair'),
  ('PC workstation', 'Desktop PC with 24" monitor'),
  ('Microwave oven', 'Sharp 25L microwave oven'),
  ('Coffee press',   'Stainless steel French press'),
  ('Sink',           'Single-bowl stainless steel sink'),
  ('Plate',          '10" ceramic dinner plate'),
  ('Utensil set',    'Spoon, fork and knife set'),
  ('Long table',     '6ft folding table'),
  ('Round table',    '5ft round banquet table'),
  ('Chair',          'Stackable dining chair'),
  ('Projector',      'Epson full HD projector'),
  ('Whiteboard',     '4ft x 6ft magnetic whiteboard');

INSERT INTO venue_amenity (venue_id, amenity_id, quantity) VALUES
  (1, 1, 1), (1, 2, 1), (1, 3, 22),
  (2, 4, 50),
  (3, 5, 2), (3, 6, 1), (3, 7, 2), (3, 8, 50), (3, 9, 80), (3, 10, 6), (3, 11, 4), (3, 12, 65),
  (4, 11, 10), (4, 12, 80),
  (5, 2, 2), (5, 3, 10),
  (6, 13, 1), (6, 3, 120),
  (7, 14, 1), (7, 3, 12),
  (8, 3, 8);

INSERT INTO customer (customer_last_name, customer_first_name, customer_middle_initial, customer_birthdate, customer_location) VALUES
  ('Reyes',      'Colleen', 'L',  '2002-07-17', 'Metro'),
  ('Garcia',     'Miguel',  'A',  '1999-03-02', 'Metro'),
  ('Lim',        'Hannah',  NULL, '2001-11-20', 'Metro'),
  ('Bautista',   'Jose',    'R',  '1995-05-14', 'Province'),
  ('Villanueva', 'Ana',     'C',  '2003-01-30', 'Metro');

INSERT INTO renovation (venue_id, start_date, end_date, description) VALUES
  (1, '2026-11-01', NULL,         'Repainting and new carpet'),
  (3, '2024-01-08', '2024-02-15', 'New sinks and counters'),
  (5, '2025-06-02', '2025-06-20', 'Rewiring and new lighting'),
  (6, '2025-09-01', '2025-10-10', 'New carpet and stage'),
  (2, '2026-03-02', '2026-03-27', 'Upgraded PC workstations');

INSERT INTO reservation (customer_id, venue_id, number_of_participants, start_datetime, end_datetime) VALUES
  (1, 2, 25, '2024-08-24 09:00', '2024-08-25 17:00'),
  (1, 3, 25, '2024-08-24 11:00', '2024-08-25 19:00'),
  (1, 4, 48, '2024-08-25 19:30', '2024-08-25 23:00'),
  (1, 5, 2,  '2024-09-01 10:00', '2024-09-01 17:00'),
  (2, 6, 80, '2026-12-03 13:00', '2026-12-03 17:00'),
  (3, 7, 6,  '2026-12-04 09:00', '2026-12-04 12:00'),
  (4, 2, 30, '2026-12-05 08:00', '2026-12-05 17:00'),
  (5, 8, 4,  '2026-12-07 10:00', '2026-12-07 15:00'),
  (5, 5, 8,  '2026-12-08 13:00', '2026-12-08 18:00'),
  (5, 7, 10, '2026-12-09 09:00', '2026-12-09 18:00'),
  (3, 3, 20, '2026-12-10 11:00', '2026-12-10 14:00'),
  (2, 8, 6,  '2026-12-11 10:00', '2026-12-11 16:00'),
  (2, 4, 60, '2026-12-12 17:00', '2026-12-12 22:00'),
  (4, 6, 110, '2026-12-14 08:00', '2026-12-15 17:00'),
  (1, 2, 40, '2026-12-16 09:00', '2026-12-16 17:00'),
  (3, 4, 75, '2026-12-19 18:00', '2026-12-19 23:00');
