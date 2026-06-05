-- ============================================================
-- Migration: Add backend-calculated progress columns + assignments table
-- Apply this in your Supabase SQL editor (Dashboard > SQL)
-- ============================================================

-- 0. assignments table
--    Stores AI-generated assignments for each phase/module.
CREATE TABLE IF NOT EXISTS public.assignments (
    id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    phase_id      uuid NOT NULL REFERENCES public.phases(id) ON DELETE CASCADE,
    title         text NOT NULL DEFAULT '',
    problem       text NOT NULL DEFAULT '',
    requirements  text[] NOT NULL DEFAULT '{}',
    expected_output text NOT NULL DEFAULT '',
    level         text NOT NULL DEFAULT 'beginner',
    order_index   integer NOT NULL DEFAULT 0,
    created_at    timestamptz NOT NULL DEFAULT now()
);

-- Enable RLS on assignments
ALTER TABLE public.assignments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can read assignments" ON public.assignments;
CREATE POLICY "Anyone can read assignments"
ON public.assignments FOR SELECT
USING (true);

DROP POLICY IF EXISTS "Service role can manage assignments" ON public.assignments;
CREATE POLICY "Service role can manage assignments"
ON public.assignments FOR ALL
USING (true)
WITH CHECK (true);

-- 1. user_stats table
--    Stores XP, streak and hours that are calculated server-side.
CREATE TABLE IF NOT EXISTS public.user_stats (
    id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id             text NOT NULL UNIQUE,
    xp                  integer NOT NULL DEFAULT 0,
    streak              integer NOT NULL DEFAULT 0,
    last_activity_date  date,
    total_hours_learned numeric(10, 2) NOT NULL DEFAULT 0,
    created_at          timestamptz NOT NULL DEFAULT now(),
    updated_at          timestamptz NOT NULL DEFAULT now()
);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_user_stats_updated_at ON public.user_stats;
CREATE TRIGGER set_user_stats_updated_at
BEFORE UPDATE ON public.user_stats
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 2. roadmaps table — add pre-calculated progress columns
ALTER TABLE public.roadmaps
    ADD COLUMN IF NOT EXISTS overall_percent    integer NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS completed_topics   integer NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS completed_phases   integer NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS current_phase_idx  integer NOT NULL DEFAULT 0;

-- 3. phases table — add completion flag
ALTER TABLE public.phases
    ADD COLUMN IF NOT EXISTS is_completed  boolean NOT NULL DEFAULT false,
    ADD COLUMN IF NOT EXISTS completed_at  timestamptz;

-- 4. user_progress table — add explicit completed_at if missing
ALTER TABLE public.user_progress
    ADD COLUMN IF NOT EXISTS completed_at timestamptz;

-- Back-fill completed_at from updated_at where possible
-- (user_progress uses updated_at, not created_at)
UPDATE public.user_progress
SET completed_at = updated_at
WHERE completed_at IS NULL AND updated_at IS NOT NULL;

-- 5. RLS policies for user_stats
--    The backend uses the service role key so it can bypass RLS,
--    but these policies allow anon/authenticated reads from the frontend if needed.
ALTER TABLE public.user_stats ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can read own stats" ON public.user_stats;
CREATE POLICY "Users can read own stats"
ON public.user_stats FOR SELECT
USING (user_id = auth.uid()::text);

DROP POLICY IF EXISTS "Service role can manage stats" ON public.user_stats;
CREATE POLICY "Service role can manage stats"
ON public.user_stats FOR ALL
USING (true)
WITH CHECK (true);

-- Done!
SELECT 'Migration applied successfully.' AS result;
