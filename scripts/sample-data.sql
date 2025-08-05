-- Insertar CPUs de ejemplo
INSERT INTO cpus (name, brand, socket, cores, threads, base_clock, boost_clock, tdp, price, performance_score) VALUES
('Intel Core i5-12400F', 'Intel', 'LGA1700', 6, 12, 2.50, 4.40, 65, 159, 85),
('Intel Core i5-13600K', 'Intel', 'LGA1700', 14, 20, 3.50, 5.10, 125, 319, 95),
('Intel Core i7-12700K', 'Intel', 'LGA1700', 12, 20, 3.60, 5.00, 125, 409, 100),
('Intel Core i7-13700K', 'Intel', 'LGA1700', 16, 24, 3.40, 5.40, 125, 419, 110),
('Intel Core i9-13900K', 'Intel', 'LGA1700', 24, 32, 3.00, 5.80, 125, 589, 125),
('AMD Ryzen 5 5600X', 'AMD', 'AM4', 6, 12, 3.70, 4.60, 65, 199, 88),
('AMD Ryzen 5 7600X', 'AMD', 'AM5', 6, 12, 4.70, 5.30, 105, 299, 92),
('AMD Ryzen 7 5800X3D', 'AMD', 'AM4', 8, 16, 3.40, 4.50, 105, 449, 105),
('AMD Ryzen 7 7700X', 'AMD', 'AM5', 8, 16, 4.50, 5.40, 105, 399, 108),
('AMD Ryzen 9 7900X', 'AMD', 'AM5', 12, 24, 4.70, 5.60, 170, 549, 120);

-- Insertar Motherboards de ejemplo
INSERT INTO motherboards (name, brand, socket, chipset, form_factor, ram_type, max_ram, ram_slots, pcie_slots, m2_slots, sata_ports, price) VALUES
('ASUS ROG STRIX B550-F', 'ASUS', 'AM4', 'B550', 'ATX', 'DDR4', 128, 4, 3, 2, 6, 189),
('MSI MAG B550 TOMAHAWK', 'MSI', 'AM4', 'B550', 'ATX', 'DDR4', 128, 4, 3, 2, 6, 179),
('ASUS TUF Gaming X570-PLUS', 'ASUS', 'AM4', 'X570', 'ATX', 'DDR4', 128, 4, 3, 2, 8, 199),
('MSI MPG X570 GAMING PLUS', 'MSI', 'AM4', 'X570', 'ATX', 'DDR4', 128, 4, 3, 2, 6, 169),
('ASUS PRIME B660M-A', 'ASUS', 'LGA1700', 'B660', 'Micro-ATX', 'DDR4', 128, 4, 2, 2, 4, 139),
('MSI PRO B660M-A', 'MSI', 'LGA1700', 'B660', 'Micro-ATX', 'DDR4', 128, 4, 2, 1, 4, 119),
('ASUS ROG STRIX Z690-E', 'ASUS', 'LGA1700', 'Z690', 'ATX', 'DDR5', 128, 4, 4, 4, 6, 479),
('MSI MAG Z690 TOMAHAWK', 'MSI', 'LGA1700', 'Z690', 'ATX', 'DDR5', 128, 4, 3, 3, 6, 269),
('GIGABYTE B550 AORUS ELITE', 'GIGABYTE', 'AM4', 'B550', 'ATX', 'DDR4', 128, 4, 3, 2, 6, 159),
('ASRock B550M PRO4', 'ASRock', 'AM4', 'B550', 'Micro-ATX', 'DDR4', 128, 4, 2, 2, 6, 89);

-- Insertar módulos RAM de ejemplo
INSERT INTO ram_modules (name, brand, type, capacity, speed, modules, cas_latency, voltage, price) VALUES
('Corsair Vengeance LPX 16GB DDR4-3200', 'Corsair', 'DDR4', 16, 3200, 2, 16, 1.35, 79),
('G.Skill Ripjaws V 16GB DDR4-3600', 'G.Skill', 'DDR4', 16, 3600, 2, 16, 1.35, 89),
('Corsair Vengeance RGB Pro 32GB DDR4-3200', 'Corsair', 'DDR4', 32, 3200, 2, 16, 1.35, 149),
('G.Skill Trident Z Neo 32GB DDR4-3600', 'G.Skill', 'DDR4', 32, 3600, 2, 16, 1.35, 179),
('Corsair Dominator Platinum RGB 32GB DDR4-3200', 'Corsair', 'DDR4', 32, 3200, 2, 16, 1.35, 299),
('Kingston Fury Beast 16GB DDR5-5600', 'Kingston', 'DDR5', 16, 5600, 2, 36, 1.25, 129),
('Corsair Vengeance DDR5-5600 32GB', 'Corsair', 'DDR5', 32, 5600, 2, 36, 1.25, 249),
('G.Skill Trident Z5 RGB 32GB DDR5-6000', 'G.Skill', 'DDR5', 32, 6000, 2, 36, 1.35, 329),
('Crucial Ballistix 16GB DDR4-3200', 'Crucial', 'DDR4', 16, 3200, 2, 16, 1.35, 69),
('TeamGroup T-Force Delta RGB 16GB DDR4-3200', 'TeamGroup', 'DDR4', 16, 3200, 2, 16, 1.35, 74);

-- Insertar GPUs de ejemplo
INSERT INTO gpus (name, brand, chipset, memory_size, memory_type, base_clock, boost_clock, memory_clock, bus_width, tdp, length, width, height, pcie_power_connectors, price, performance_score) VALUES
('NVIDIA RTX 3060', 'NVIDIA', 'GA106', 12, 'GDDR6', 1320, 1777, 15000, 192, 170, 242, 112, 40, '1x8-pin', 329, 70),
('NVIDIA RTX 3060 Ti', 'NVIDIA', 'GA104', 8, 'GDDR6', 1410, 1665, 14000, 256, 200, 242, 112, 40, '1x8-pin', 399, 80),
('NVIDIA RTX 3070', 'NVIDIA', 'GA104', 8, 'GDDR6', 1500, 1725, 14000, 256, 220, 285, 112, 40, '1x8-pin', 499, 90),
('NVIDIA RTX 3080', 'NVIDIA', 'GA102', 10, 'GDDR6X', 1440, 1710, 19000, 320, 320, 285, 112, 40, '2x8-pin', 699, 105),
('NVIDIA RTX 4060', 'NVIDIA', 'AD107', 8, 'GDDR6', 1830, 2460, 17000, 128, 115, 242, 112, 40, '1x8-pin', 299, 75),
('NVIDIA RTX 4070', 'NVIDIA', 'AD104', 12, 'GDDR6X', 1920, 2475, 21000, 192, 200, 285, 112, 40, '1x8-pin', 599, 95),
('NVIDIA RTX 4080', 'NVIDIA', 'AD103', 16, 'GDDR6X', 2205, 2505, 22400, 256, 320, 310, 137, 61, '1x16-pin', 1199, 115),
('AMD RX 6600 XT', 'AMD', 'RDNA2', 8, 'GDDR6', 1968, 2589, 16000, 128, 160, 242, 120, 40, '1x8-pin', 379, 75),
('AMD RX 6700 XT', 'AMD', 'RDNA2', 12, 'GDDR6', 2321, 2581, 16000, 192, 230, 267, 120, 40, '2x8-pin', 479, 85),
('AMD RX 7600', 'AMD', 'RDNA3', 8, 'GDDR6', 1720, 2655, 18000, 128, 165, 204, 111, 40, '1x8-pin', 269, 78),
('AMD RX 7700 XT', 'AMD', 'RDNA3', 12, 'GDDR6', 1700, 2544, 18000, 192, 245, 276, 135, 50, '2x8-pin', 449, 92),
('AMD RX 7800 XT', 'AMD', 'RDNA3', 16, 'GDDR6', 1295, 2430, 19500, 256, 263, 287, 123, 50, '2x8-pin', 499, 100);

-- Insertar dispositivos de almacenamiento de ejemplo
INSERT INTO storage_devices (name, brand, type, interface, capacity, read_speed, write_speed, form_factor, price) VALUES
('Samsung 980 PRO 1TB NVMe SSD', 'Samsung', 'NVMe', 'M.2', 1000, 7000, 5000, 'M.2', 129),
('WD Black SN850 1TB NVMe SSD', 'Western Digital', 'NVMe', 'M.2', 1000, 7000, 5300, 'M.2', 149),
('Crucial MX4 1TB SATA SSD', 'Crucial', 'SSD', 'SATA', 1000, 560, 510, '2.5"', 89),
('Samsung 970 EVO Plus 500GB NVMe SSD', 'Samsung', 'NVMe', 'M.2', 500, 3500, 3200, 'M.2', 79),
('WD Blue 1TB SATA SSD', 'Western Digital', 'SSD', 'SATA', 1000, 560, 530, '2.5"', 79),
('Seagate Barracuda 2TB HDD', 'Seagate', 'HDD', 'SATA', 2000, 220, 220, '3.5"', 54),
('WD Black 1TB HDD', 'Western Digital', 'HDD', 'SATA', 1000, 150, 150, '3.5"', 69),
('Samsung 980 500GB NVMe SSD', 'Samsung', 'NVMe', 'M.2', 500, 3500, 3000, 'M.2', 59),
('Kingston NV2 1TB NVMe SSD', 'Kingston', 'NVMe', 'M.2', 1000, 3500, 2100, 'M.2', 69),
('Crucial P3 1TB NVMe SSD', 'Crucial', 'NVMe', 'M.2', 1000, 3500, 3000, 'M.2', 79);

-- Insertar fuentes de poder de ejemplo
INSERT INTO power_supplies (name, brand, wattage, efficiency_rating, modular_type, form_factor, pcie_connectors, sata_connectors, molex_connectors, price) VALUES
('Corsair RM750x 750W 80+ Gold', 'Corsair', 750, '80+ Gold', 'Full', 'ATX', 4, 8, 4, 129),
('EVGA SuperNOVA 650 G5 650W 80+ Gold', 'EVGA', 650, '80+ Gold', 'Full', 'ATX', 4, 6, 4, 109),
('Seasonic Focus GX-850 850W 80+ Gold', 'Seasonic', 850, '80+ Gold', 'Full', 'ATX', 4, 8, 4, 149),
('Corsair CV650 650W 80+ Bronze', 'Corsair', 650, '80+ Bronze', 'Non', 'ATX', 2, 6, 3, 79),
('EVGA BR 600W 80+ Bronze', 'EVGA', 600, '80+ Bronze', 'Non', 'ATX', 2, 6, 3, 59),
('Seasonic Focus PX-750 750W 80+ Platinum', 'Seasonic', 750, '80+ Platinum', 'Full', 'ATX', 4, 8, 4, 159),
('Corsair HX1000 1000W 80+ Platinum', 'Corsair', 1000, '80+ Platinum', 'Full', 'ATX', 6, 10, 4, 219),
('EVGA SuperNOVA 850 G6 850W 80+ Gold', 'EVGA', 850, '80+ Gold', 'Full', 'ATX', 4, 8, 4, 139),
('Seasonic Prime TX-1000 1000W 80+ Titanium', 'Seasonic', 1000, '80+ Titanium', 'Full', 'ATX', 6, 10, 4, 299),
('Corsair SF750 750W 80+ Platinum SFX', 'Corsair', 750, '80+ Platinum', 'Full', 'SFX', 4, 8, 4, 189);

-- Insertar gabinetes de ejemplo
INSERT INTO cases (name, brand, form_factor, max_gpu_length, max_cpu_cooler_height, drive_bays_25, drive_bays_35, expansion_slots, front_usb_ports, front_usb3_ports, price) VALUES
('NZXT H510 Mid Tower', 'NZXT', 'ATX', 381, 165, 2, 2, 7, 1, 1, 79),
('Corsair 4000D Airflow Mid Tower', 'Corsair', 'ATX', 360, 170, 2, 2, 7, 1, 1, 99),
('Fractal Design Meshify C Mid Tower', 'Fractal Design', 'ATX', 315, 172, 2, 2, 7, 2, 1, 109),
('Lian Li PC-O11 Dynamic Mid Tower', 'Lian Li', 'ATX', 420, 155, 2, 0, 7, 2, 1, 139),
('Cooler Master MasterBox TD500 Mesh', 'Cooler Master', 'ATX', 410, 165, 2, 2, 7, 2, 1, 89),
('Phanteks Eclipse P400A Mid Tower', 'Phanteks', 'ATX', 420, 160, 2, 2, 7, 2, 1, 79),
('be quiet! Pure Base 500DX Mid Tower', 'be quiet!', 'ATX', 369, 190, 2, 2, 7, 2, 1, 99),
('Corsair iCUE 5000X RGB Mid Tower', 'Corsair', 'ATX', 420, 170, 4, 2, 7, 1, 1, 179),
('NZXT H7 Flow Mid Tower', 'NZXT', 'ATX', 400, 185, 2, 2, 7, 1, 2, 129),
('Fractal Design Define 7 Mid Tower', 'Fractal Design', 'ATX', 440, 185, 2, 6, 7, 2, 1, 169);

-- Insertar coolers de CPU de ejemplo
INSERT INTO cpu_coolers (name, brand, type, socket_compatibility, height, radiator_size, tdp_rating, price) VALUES
('Noctua NH-D15', 'Noctua', 'Air', '{"LGA1700","AM4","AM5"}', 165, NULL, 220, 99),
('Corsair H100i RGB PLATINUM', 'Corsair', 'AIO', '{"LGA1700","AM4","AM5"}', NULL, 240, 250, 159),
('be quiet! Dark Rock Pro 4', 'be quiet!', 'Air', '{"LGA1700","AM4"}', 163, NULL, 250, 89),
('NZXT Kraken X63', 'NZXT', 'AIO', '{"LGA1700","AM4","AM5"}', NULL, 280, 280, 149),
('Cooler Master Hyper 212 RGB Black Edition', 'Cooler Master', 'Air', '{"LGA1700","AM4","AM5"}', 159, NULL, 150, 49),
('Arctic Liquid Freezer II 280', 'Arctic', 'AIO', '{"LGA1700","AM4","AM5"}', NULL, 280, 300, 119),
('Noctua NH-U12S', 'Noctua', 'Air', '{"LGA1700","AM4","AM5"}', 158, NULL, 165, 69),
('Corsair H150i ELITE CAPELLIX', 'Corsair', 'AIO', '{"LGA1700","AM4","AM5"}', NULL, 360, 300, 189),
('Scythe Fuma 2', 'Scythe', 'Air', '{"LGA1700","AM4"}', 155, NULL, 250, 59),
('EK-AIO 240 D-RGB', 'EK Water Blocks', 'AIO', '{"LGA1700","AM4","AM5"}', NULL, 240, 250, 129);


-- Insertar nuevas Motherboards B650 y X670
INSERT INTO motherboards (
    name,
    brand,
    socket,
    chipset,
    form_factor,
    ram_type,
    max_ram,
    ram_slots,
    pcie_slots,
    m2_slots,
    sata_ports,
    price
) VALUES
('ASUS ROG STRIX B650-E', 'ASUS', 'AM5', 'B650', 'ATX', 'DDR5', 128, 4, 3, 4, 6, 249),
('MSI MPG X670E',       'MSI',  'AM5', 'X670', 'ATX', 'DDR5', 128, 4, 4, 4, 6, 329);



-- Insertar algunas compatibilidades automáticas
INSERT INTO cpu_motherboard_compatibility (cpu_id, motherboard_id, is_compatible, notes)
SELECT c.id, m.id, true, 'Compatible'
FROM cpus c, motherboards m
WHERE c.socket = m.socket;

-- Insertar compatibilidades RAM-Motherboard
INSERT INTO ram_motherboard_compatibility (ram_id, motherboard_id, is_compatible, max_supported_speed, notes)
SELECT r.id, m.id, true, r.speed, 'Compatible'
FROM ram_modules r, motherboards m
WHERE r.type = m.ram_type;

-- Insertar compatibilidades GPU-Case
INSERT INTO gpu_case_compatibility (gpu_id, case_id, is_compatible, clearance_notes)
SELECT g.id, c.id, 
       CASE WHEN g.length <= c.max_gpu_length THEN true ELSE false END,
       CASE WHEN g.length <= c.max_gpu_length 
            THEN 'Compatible - ' || (c.max_gpu_length - g.length) || 'mm clearance'
            ELSE 'Incompatible - GPU too long by ' || (g.length - c.max_gpu_length) || 'mm'
       END
FROM gpus g, cases c;



-- Insertar una build de ejemplo
INSERT INTO saved_builds (build_name, cpu_id, motherboard_id, ram_id, gpu_id, storage_id, psu_id, case_id, cooler_id, total_price, use_case, notes)
VALUES (
    'Gaming Build 1440p',
    (SELECT id FROM cpus WHERE name = 'AMD Ryzen 7 7700X'),
    (SELECT id FROM motherboards WHERE name = 'ASUS ROG STRIX B550-F'),
    (SELECT id FROM ram_modules WHERE name = 'G.Skill Ripjaws V 16GB DDR4-3600'),
    (SELECT id FROM gpus WHERE name = 'NVIDIA RTX 4070'),
    (SELECT id FROM storage_devices WHERE name = 'Samsung 980 PRO 1TB NVMe SSD'),
    (SELECT id FROM power_supplies WHERE name = 'Corsair RM750x 750W 80+ Gold'),
    (SELECT id FROM cases WHERE name = 'Corsair 4000D Airflow Mid Tower'),
    (SELECT id FROM cpu_coolers WHERE name = 'Noctua NH-D15'),
    1499.00,
    'Gaming 1440p',
    'Build optimizada para gaming en 1440p con excelente rendimiento'
);
