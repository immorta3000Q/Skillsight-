-- SQL Schema for SkillSight

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table for raw market data (job listings)
CREATE TABLE IF NOT EXISTS raw_market_data (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  source TEXT,
  job_title TEXT NOT NULL,
  raw_description TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table for extracted trends (processed skills)
CREATE TABLE IF NOT EXISTS extracted_trends (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  raw_data_id UUID REFERENCES raw_market_data(id) ON DELETE CASCADE,
  skill_name TEXT NOT NULL,
  demand_weight INTEGER CHECK (demand_weight >= 1 AND demand_weight <= 10),
  category TEXT CHECK (category IN ('Frontend', 'Backend', 'DevOps', 'Design')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Note: 'users' table is managed by Supabase Auth (auth.users)
-- You can create a public.users table that syncs with auth.users if needed
-- CREATE TABLE public.users (
--   id UUID REFERENCES auth.users NOT NULL PRIMARY KEY,
--   email TEXT
-- );
