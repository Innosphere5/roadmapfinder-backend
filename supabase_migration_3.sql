-- ============================================================
-- Migration 3: Drop roadmaps_level_check constraint
-- Apply this in your Supabase SQL editor (Dashboard > SQL)
-- ============================================================

ALTER TABLE public.roadmaps DROP CONSTRAINT IF EXISTS roadmaps_level_check;

-- Optionally, if you want to enforce the new levels instead of dropping it entirely, you can add:
-- ALTER TABLE public.roadmaps ADD CONSTRAINT roadmaps_level_check CHECK (level IN ('student', 'freelancer', 'experienced', 'other', 'beginner', 'intermediate', 'advanced'));

SELECT 'Migration 3 applied successfully. Constraint dropped.' AS result;
