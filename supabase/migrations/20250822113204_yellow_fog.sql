/*
  # Update applications table structure

  1. Changes to applications table
    - Remove phone column
    - Add country column
    - Add why_join column for motivation question
    - Add favorite_hobby column for hobby question
    - Add cover_letter_url column for cover letter file
    - Add cover_letter_filename column for cover letter filename

  2. Security
    - Maintain existing RLS policies
*/

-- Add new columns to applications table
DO $$
BEGIN
  -- Add country column
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'applications' AND column_name = 'country'
  ) THEN
    ALTER TABLE applications ADD COLUMN country text NOT NULL DEFAULT '';
  END IF;

  -- Add why_join column
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'applications' AND column_name = 'why_join'
  ) THEN
    ALTER TABLE applications ADD COLUMN why_join text NOT NULL DEFAULT '';
  END IF;

  -- Add favorite_hobby column
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'applications' AND column_name = 'favorite_hobby'
  ) THEN
    ALTER TABLE applications ADD COLUMN favorite_hobby text NOT NULL DEFAULT '';
  END IF;

  -- Add cover_letter_url column
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'applications' AND column_name = 'cover_letter_url'
  ) THEN
    ALTER TABLE applications ADD COLUMN cover_letter_url text NOT NULL DEFAULT '';
  END IF;

  -- Add cover_letter_filename column
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'applications' AND column_name = 'cover_letter_filename'
  ) THEN
    ALTER TABLE applications ADD COLUMN cover_letter_filename text NOT NULL DEFAULT '';
  END IF;
END $$;

-- Remove phone column if it exists
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'applications' AND column_name = 'phone'
  ) THEN
    ALTER TABLE applications DROP COLUMN phone;
  END IF;
END $$;