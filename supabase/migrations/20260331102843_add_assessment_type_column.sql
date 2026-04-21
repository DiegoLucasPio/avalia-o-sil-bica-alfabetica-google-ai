/*
  # Add Assessment Type Column

  1. Changes
    - Add `assessment_type` column to assessments table
    - Allows tracking whether assessment is 'initial' or 'final'
    - Sets default to 'initial'
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'assessments' AND column_name = 'assessment_type'
  ) THEN
    ALTER TABLE assessments ADD COLUMN assessment_type text DEFAULT 'initial' CHECK (assessment_type IN ('initial', 'final'));
  END IF;
END $$;