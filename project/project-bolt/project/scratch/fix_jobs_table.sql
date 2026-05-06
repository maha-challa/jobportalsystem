-- Copy and paste this script into the Supabase SQL Editor to fix your database schema

-- Add missing columns to the 'jobs' table if they don't exist
DO $$ 
BEGIN 
    -- Add 'status' column
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='jobs' AND column_name='status') THEN
        ALTER TABLE jobs ADD COLUMN status TEXT DEFAULT 'approved';
    END IF;

    -- Add 'salary_min' column
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='jobs' AND column_name='salary_min') THEN
        ALTER TABLE jobs ADD COLUMN salary_min BIGINT DEFAULT 0;
    END IF;

    -- Add 'salary_max' column
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='jobs' AND column_name='salary_max') THEN
        ALTER TABLE jobs ADD COLUMN salary_max BIGINT DEFAULT 0;
    END IF;

    -- Add 'salary_currency' column
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='jobs' AND column_name='salary_currency') THEN
        ALTER TABLE jobs ADD COLUMN salary_currency TEXT DEFAULT 'INR';
    END IF;

    -- Add 'is_featured' column
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='jobs' AND column_name='is_featured') THEN
        ALTER TABLE jobs ADD COLUMN is_featured BOOLEAN DEFAULT false;
    END IF;

    -- Add 'views_count' column
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='jobs' AND column_name='views_count') THEN
        ALTER TABLE jobs ADD COLUMN views_count INTEGER DEFAULT 0;
    END IF;

    -- Add 'applications_count' column
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='jobs' AND column_name='applications_count') THEN
        ALTER TABLE jobs ADD COLUMN applications_count INTEGER DEFAULT 0;
    END IF;

    -- Add 'benefits' column
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='jobs' AND column_name='benefits') THEN
        ALTER TABLE jobs ADD COLUMN benefits TEXT[] DEFAULT '{}';
    END IF;

    -- Add 'skills_required' column
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='jobs' AND column_name='skills_required') THEN
        ALTER TABLE jobs ADD COLUMN skills_required TEXT[] DEFAULT '{}';
    END IF;

    -- Add 'apply_deadline' column
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='jobs' AND column_name='apply_deadline') THEN
        ALTER TABLE jobs ADD COLUMN apply_deadline TIMESTAMP WITH TIME ZONE;
    END IF;

    -- Add 'experience_years_min' column
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='jobs' AND column_name='experience_years_min') THEN
        ALTER TABLE jobs ADD COLUMN experience_years_min INTEGER DEFAULT 0;
    END IF;

    -- Add 'experience_years_max' column
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='jobs' AND column_name='experience_years_max') THEN
        ALTER TABLE jobs ADD COLUMN experience_years_max INTEGER DEFAULT 0;
    END IF;

    -- Add 'updated_at' column
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='jobs' AND column_name='updated_at') THEN
        ALTER TABLE jobs ADD COLUMN updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();
    END IF;
END $$;
