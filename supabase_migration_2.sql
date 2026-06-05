-- ============================================================
-- Migration 2: Add user_assignments and notifications
-- Apply this in your Supabase SQL editor (Dashboard > SQL)
-- ============================================================

-- 1. user_assignments table
--    Tracks when a user completes an assignment.
CREATE TABLE IF NOT EXISTS public.user_assignments (
    id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id       text NOT NULL,
    assignment_id uuid NOT NULL REFERENCES public.assignments(id) ON DELETE CASCADE,
    status        text NOT NULL DEFAULT 'APPROVED',
    completed_at  timestamptz NOT NULL DEFAULT now(),
    UNIQUE(user_id, assignment_id)
);

ALTER TABLE public.user_assignments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can read own assignments" ON public.user_assignments;
CREATE POLICY "Users can read own assignments"
ON public.user_assignments FOR SELECT
USING (user_id = auth.uid()::text);

DROP POLICY IF EXISTS "Service role can manage user_assignments" ON public.user_assignments;
CREATE POLICY "Service role can manage user_assignments"
ON public.user_assignments FOR ALL
USING (true)
WITH CHECK (true);

-- 2. notifications table
--    Stores mentor updates and system alerts for the user.
CREATE TABLE IF NOT EXISTS public.notifications (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id     text NOT NULL,
    title       text NOT NULL,
    message     text NOT NULL,
    type        text NOT NULL DEFAULT 'SYSTEM',
    is_read     boolean NOT NULL DEFAULT false,
    created_at  timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can read own notifications" ON public.notifications;
CREATE POLICY "Users can read own notifications"
ON public.notifications FOR SELECT
USING (user_id = auth.uid()::text);

DROP POLICY IF EXISTS "Users can update own notifications" ON public.notifications;
CREATE POLICY "Users can update own notifications"
ON public.notifications FOR UPDATE
USING (user_id = auth.uid()::text)
WITH CHECK (user_id = auth.uid()::text);

DROP POLICY IF EXISTS "Service role can manage notifications" ON public.notifications;
CREATE POLICY "Service role can manage notifications"
ON public.notifications FOR ALL
USING (true)
WITH CHECK (true);

-- Enable Realtime for notifications
alter publication supabase_realtime add table public.notifications;

-- Done!
SELECT 'Migration 2 applied successfully.' AS result;
