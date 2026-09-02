-- ============================================================
-- Migration 6: Add roadmap_templates table for DB-first roadmap caching
-- Apply this in your Supabase SQL editor (Dashboard > SQL)
-- ============================================================

CREATE TABLE IF NOT EXISTS public.roadmap_templates (
    id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    category      text NOT NULL, -- 'fullstack', 'frontend', 'backend', 'systemdesign', 'dsa', 'genai', 'generic'
    skill         text NOT NULL,
    level         text NOT NULL DEFAULT 'beginner',
    language      text NOT NULL DEFAULT 'english',
    roadmap_json  jsonb NOT NULL,
    created_at    timestamptz NOT NULL DEFAULT now(),
    updated_at    timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT unique_roadmap_template UNIQUE (category, level, language)
);

-- Index for fast lookup by category, level, and language
CREATE INDEX IF NOT EXISTS idx_roadmap_templates_lookup ON public.roadmap_templates(category, level, language);

-- Enable Row Level Security (RLS)
ALTER TABLE public.roadmap_templates ENABLE ROW LEVEL SECURITY;

-- Anyone can read roadmap templates
DROP POLICY IF EXISTS "Anyone can read roadmap templates" ON public.roadmap_templates;
CREATE POLICY "Anyone can read roadmap templates"
ON public.roadmap_templates FOR SELECT
USING (true);

-- Service role can manage (insert/update/delete) roadmap templates
DROP POLICY IF EXISTS "Service role can manage roadmap templates" ON public.roadmap_templates;
CREATE POLICY "Service role can manage roadmap templates"
ON public.roadmap_templates FOR ALL
USING (true)
WITH CHECK (true);

SELECT 'Migration 6 applied successfully. Added roadmap_templates table.' AS result;
