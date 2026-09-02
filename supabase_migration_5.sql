-- ============================================================
-- Migration 5: Add quizzes table for topic-level quiz caching
-- Apply this in your Supabase SQL editor (Dashboard > SQL)
-- ============================================================

CREATE TABLE IF NOT EXISTS public.quizzes (
    id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    topic_id      uuid REFERENCES public.topics(id) ON DELETE CASCADE,
    topic_title   text NOT NULL,
    questions     jsonb NOT NULL,
    created_at    timestamptz NOT NULL DEFAULT now(),
    updated_at    timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT unique_topic_id UNIQUE (topic_id)
);

-- Index for fast lookup by topic_id and topic_title
CREATE INDEX IF NOT EXISTS idx_quizzes_topic_id ON public.quizzes(topic_id);
CREATE INDEX IF NOT EXISTS idx_quizzes_topic_title ON public.quizzes(topic_title);

-- Auto-update updated_at timestamp
DROP TRIGGER IF EXISTS set_quizzes_updated_at ON public.quizzes;
CREATE TRIGGER set_quizzes_updated_at
BEFORE UPDATE ON public.quizzes
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security (RLS)
ALTER TABLE public.quizzes ENABLE ROW LEVEL SECURITY;

-- Anyone can read quizzes
DROP POLICY IF EXISTS "Anyone can read quizzes" ON public.quizzes;
CREATE POLICY "Anyone can read quizzes"
ON public.quizzes FOR SELECT
USING (true);

-- Service role can manage (insert/update/delete) quizzes
DROP POLICY IF EXISTS "Service role can manage quizzes" ON public.quizzes;
CREATE POLICY "Service role can manage quizzes"
ON public.quizzes FOR ALL
USING (true)
WITH CHECK (true);

SELECT 'Migration 5 applied successfully. Added quizzes table.' AS result;
