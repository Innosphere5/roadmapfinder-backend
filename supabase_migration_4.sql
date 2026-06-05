-- ============================================================
-- Migration 4: Add mentor usage tracking
-- Apply this in your Supabase SQL editor (Dashboard > SQL)
-- ============================================================

ALTER TABLE public.user_stats
ADD COLUMN IF NOT EXISTS mentor_uses_today INT DEFAULT 0,
ADD COLUMN IF NOT EXISTS last_mentor_use_date TEXT DEFAULT NULL;

SELECT 'Migration 4 applied successfully. Added mentor usage tracking.' AS result;
