-- Tabla de CPUs
CREATE TABLE cpus (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    brand VARCHAR(50) NOT NULL,
    socket VARCHAR(50) NOT NULL,
    cores INTEGER NOT NULL,
    threads INTEGER NOT NULL,
    base_clock DECIMAL(4,2) NOT NULL,
    boost_clock DECIMAL(4,2),
    tdp INTEGER NOT NULL,
    price DECIMAL(10,2),
    performance_score INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Motherboards
CREATE TABLE motherboards (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    brand VARCHAR(50) NOT NULL,
    socket VARCHAR(50) NOT NULL,
    chipset VARCHAR(50) NOT NULL,
    form_factor VARCHAR(20) NOT NULL,
    ram_type VARCHAR(10) NOT NULL,
    max_ram INTEGER NOT NULL,
    ram_slots INTEGER NOT NULL,
    pcie_slots INTEGER NOT NULL,
    m2_slots INTEGER NOT NULL,
    sata_ports INTEGER NOT NULL,
    price DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de RAM
CREATE TABLE ram_modules (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    brand VARCHAR(50) NOT NULL,
    type VARCHAR(10) NOT NULL, -- DDR4, DDR5
    capacity INTEGER NOT NULL, -- en GB
    speed INTEGER NOT NULL, -- en MHz
    modules INTEGER NOT NULL, -- cantidad de módulos en el kit
    cas_latency INTEGER,
    voltage DECIMAL(3,2),
    price DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de GPUs
CREATE TABLE gpus (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    brand VARCHAR(50) NOT NULL,
    chipset VARCHAR(100) NOT NULL,
    memory_size INTEGER NOT NULL, -- en GB
    memory_type VARCHAR(20) NOT NULL,
    base_clock INTEGER,
    boost_clock INTEGER,
    memory_clock INTEGER,
    bus_width INTEGER,
    tdp INTEGER NOT NULL,
    length INTEGER, -- en mm
    width INTEGER, -- en mm
    height INTEGER, -- en mm
    pcie_power_connectors VARCHAR(50),
    price DECIMAL(10,2),
    performance_score INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Almacenamiento
CREATE TABLE storage_devices (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    brand VARCHAR(50) NOT NULL,
    type VARCHAR(20) NOT NULL, -- SSD, HDD, NVMe
    interface VARCHAR(20) NOT NULL, -- SATA, NVMe, M.2
    capacity INTEGER NOT NULL, -- en GB
    read_speed INTEGER, -- en MB/s
    write_speed INTEGER, -- en MB/s
    form_factor VARCHAR(20), -- 2.5", 3.5", M.2
    price DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Fuentes de Poder
CREATE TABLE power_supplies (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    brand VARCHAR(50) NOT NULL,
    wattage INTEGER NOT NULL,
    efficiency_rating VARCHAR(20), -- 80+ Bronze, Gold, etc.
    modular_type VARCHAR(20), -- Full, Semi, Non-modular
    form_factor VARCHAR(20), -- ATX, SFX, etc.
    pcie_connectors INTEGER,
    sata_connectors INTEGER,
    molex_connectors INTEGER,
    price DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Gabinetes
CREATE TABLE cases (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    brand VARCHAR(50) NOT NULL,
    form_factor VARCHAR(20) NOT NULL, -- ATX, Micro-ATX, Mini-ITX
    max_gpu_length INTEGER, -- en mm
    max_cpu_cooler_height INTEGER, -- en mm
    drive_bays_25 INTEGER, -- bahías de 2.5"
    drive_bays_35 INTEGER, -- bahías de 3.5"
    expansion_slots INTEGER,
    front_usb_ports INTEGER,
    front_usb3_ports INTEGER,
    price DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Coolers de CPU
CREATE TABLE cpu_coolers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    brand VARCHAR(50) NOT NULL,
    type VARCHAR(20) NOT NULL, -- Air, AIO, Custom Loop
    socket_compatibility TEXT[], -- Array de sockets compatibles
    height INTEGER, -- en mm para coolers de aire
    radiator_size INTEGER, -- en mm para AIO
    tdp_rating INTEGER, -- TDP máximo soportado
    price DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Compatibilidad CPU-Motherboard
CREATE TABLE cpu_motherboard_compatibility (
    id SERIAL PRIMARY KEY,
    cpu_id INTEGER REFERENCES cpus(id),
    motherboard_id INTEGER REFERENCES motherboards(id),
    is_compatible BOOLEAN DEFAULT true,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Compatibilidad RAM-Motherboard
CREATE TABLE ram_motherboard_compatibility (
    id SERIAL PRIMARY KEY,
    ram_id INTEGER REFERENCES ram_modules(id),
    motherboard_id INTEGER REFERENCES motherboards(id),
    is_compatible BOOLEAN DEFAULT true,
    max_supported_speed INTEGER,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Compatibilidad GPU-Case
CREATE TABLE gpu_case_compatibility (
    id SERIAL PRIMARY KEY,
    gpu_id INTEGER REFERENCES gpus(id),
    case_id INTEGER REFERENCES cases(id),
    is_compatible BOOLEAN DEFAULT true,
    clearance_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Builds guardadas por usuarios
CREATE TABLE saved_builds (
    id SERIAL PRIMARY KEY,
    user_id UUID, -- Para futuro sistema de usuarios
    build_name VARCHAR(255) NOT NULL,
    cpu_id INTEGER REFERENCES cpus(id),
    motherboard_id INTEGER REFERENCES motherboards(id),
    ram_id INTEGER REFERENCES ram_modules(id),
    gpu_id INTEGER REFERENCES gpus(id),
    storage_id INTEGER REFERENCES storage_devices(id),
    psu_id INTEGER REFERENCES power_supplies(id),
    case_id INTEGER REFERENCES cases(id),
    cooler_id INTEGER REFERENCES cpu_coolers(id),
    total_price DECIMAL(10,2),
    use_case VARCHAR(100),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices para mejorar rendimiento
CREATE INDEX idx_cpus_socket ON cpus(socket);
CREATE INDEX idx_cpus_brand ON cpus(brand);
CREATE INDEX idx_motherboards_socket ON motherboards(socket);
CREATE INDEX idx_motherboards_chipset ON motherboards(chipset);
CREATE INDEX idx_ram_type ON ram_modules(type);
CREATE INDEX idx_gpus_brand ON gpus(brand);
CREATE INDEX idx_storage_type ON storage_devices(type);
CREATE INDEX idx_psu_wattage ON power_supplies(wattage);
CREATE INDEX idx_cases_form_factor ON cases(form_factor);

-- Función para calcular compatibilidad automática
CREATE OR REPLACE FUNCTION check_build_compatibility(
    p_cpu_id INTEGER,
    p_motherboard_id INTEGER,
    p_ram_id INTEGER,
    p_gpu_id INTEGER,
    p_case_id INTEGER,
    p_psu_id INTEGER
) RETURNS JSON AS $$
DECLARE
    result JSON;
    cpu_socket VARCHAR(50);
    mb_socket VARCHAR(50);
    ram_type VARCHAR(10);
    mb_ram_type VARCHAR(10);
    gpu_length INTEGER;
    case_gpu_clearance INTEGER;
    total_tdp INTEGER;
    psu_wattage INTEGER;
    issues TEXT[] := '{}';
    warnings TEXT[] := '{}';
BEGIN
    -- Verificar compatibilidad CPU-Motherboard
    SELECT c.socket, m.socket INTO cpu_socket, mb_socket
    FROM cpus c, motherboards m
    WHERE c.id = p_cpu_id AND m.id = p_motherboard_id;
    
    IF cpu_socket != mb_socket THEN
        issues := array_append(issues, 'CPU socket (' || cpu_socket || ') incompatible con motherboard socket (' || mb_socket || ')');
    END IF;
    
    -- Verificar compatibilidad RAM-Motherboard
    SELECT r.type, m.ram_type INTO ram_type, mb_ram_type
    FROM ram_modules r, motherboards m
    WHERE r.id = p_ram_id AND m.id = p_motherboard_id;
    
    IF ram_type != mb_ram_type THEN
        issues := array_append(issues, 'RAM tipo ' || ram_type || ' incompatible con motherboard que soporta ' || mb_ram_type);
    END IF;
    
    -- Verificar clearance GPU-Case
    SELECT g.length, c.max_gpu_length INTO gpu_length, case_gpu_clearance
    FROM gpus g, cases c
    WHERE g.id = p_gpu_id AND c.id = p_case_id;
    
    IF gpu_length > case_gpu_clearance THEN
        issues := array_append(issues, 'GPU (' || gpu_length || 'mm) no cabe en el gabinete (máximo ' || case_gpu_clearance || 'mm)');
    END IF;
    
    -- Verificar potencia PSU
    SELECT (c.tdp + g.tdp + 100), p.wattage INTO total_tdp, psu_wattage
    FROM cpus c, gpus g, power_supplies p
    WHERE c.id = p_cpu_id AND g.id = p_gpu_id AND p.id = p_psu_id;
    
    IF psu_wattage < (total_tdp * 1.2) THEN
        warnings := array_append(warnings, 'PSU de ' || psu_wattage || 'W podría ser insuficiente. Recomendado: ' || CEIL(total_tdp * 1.2) || 'W');
    END IF;
    
    -- Construir resultado JSON
    result := json_build_object(
        'isCompatible', array_length(issues, 1) IS NULL,
        'issues', issues,
        'warnings', warnings,
        'totalTdp', total_tdp,
        'psuWattage', psu_wattage
    );
    
    RETURN result;
END;
$$ LANGUAGE plpgsql;
