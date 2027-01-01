-- Hansalrl2 Official Website Privacy-First Schema (site_schema.sql)
-- Copyright (c) 2016-2027 Hans (@Hansalrl2) / CV Hansalrl Digital Cloud
-- Stores ONLY anonymous aggregate counters & UI theme preferences (zero PII).

CREATE TABLE IF NOT EXISTS studio_theme_stats (
    theme_id VARCHAR(24) PRIMARY KEY,
    display_name VARCHAR(64) NOT NULL,
    selection_count INTEGER NOT NULL DEFAULT 0,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO studio_theme_stats (theme_id, display_name, selection_count) VALUES
    ('midnight',  'Midnight Studio',    1),
    ('sanctuary', 'Emerald Sanctuary',  0),
    ('sakura',    'Sakura Glass',       0),
    ('velvet',    'Royal Velvet',       0),
    ('ocean',     'Ocean Abyss',        0),
    ('cyber',     'Cyber Matrix',       0),
    ('sunset',    'Amber Sunset',       0),
    ('daylight',  'Clean Daylight',     0)
ON CONFLICT (theme_id) DO NOTHING;
