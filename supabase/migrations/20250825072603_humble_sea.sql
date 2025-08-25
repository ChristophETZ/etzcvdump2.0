/*
  # Add phone number and SAP position fields

  1. Changes
    - Add `phone` column (text, required)
    - Add `sap_position` column (text, required)
    - Update existing data with default values if needed

  2. Security
    - No changes to RLS policies needed
*/

DO $$
BEGIN
  -- Add phone column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'applications' AND column_name = 'phone'
  ) THEN
    ALTER TABLE applications ADD COLUMN phone text;
  END IF;

  -- Add sap_position column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'applications' AND column_name = 'sap_position'
  ) THEN
    ALTER TABLE applications ADD COLUMN sap_position text;
  END IF;
END $$;