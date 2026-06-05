const express = require('express');
const cors = require('cors');
const { saveRoadmap } = require('./roadmapService');
const { supabase } = require('./supabase');
const { markTopicComplete, ensureUserStats, markAssignmentComplete } = require('./progressService');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Log every request
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

app.get("/", (req, res) => {
    res.send("roadmapfinder server started");
});

// ─── Save a generated roadmap ─────────────────────────────────────────────────
app.post("/api/roadmap", async (req, res) => {
    const { userId, roadmapData, generatedJson } = req.body;

    if (!userId || !roadmapData || !generatedJson) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    try {
        const { roadmapId, alreadyExists } = await saveRoadmap(userId, roadmapData, generatedJson);
        // Ensure a user_stats row exists for this user
        await ensureUserStats(userId);
        res.json({ success: true, roadmapId, alreadyExists });
    } catch (error) {
        console.error('[POST /api/roadmap] error:', error);
        res.status(500).json({ error: error.message });
    }
});

// ─── Fetch roadmap + pre-calculated progress ──────────────────────────────────
app.get("/api/roadmap/:userId", async (req, res) => {
    const { userId } = req.params;

    try {
        const { data, error } = await supabase
            .from('roadmaps')
            .select(`
                *,
                phases (
                    *,
                    assignments (
                        *,
                        user_assignments (*)
                    ),
                    topics (
                        *,
                        videos (*),
                        user_progress (*)
                    )
                )
            `)
            .eq('user_id', userId)
            .eq('is_active', true)
            .order('created_at', { ascending: false })
            .order('order_index', { foreignTable: 'phases' })
            .order('order_index', { foreignTable: 'phases.topics' })
            .order('order_index', { foreignTable: 'phases.topics.videos' });

        if (error) throw error;
        res.json(data[0] || null);
    } catch (error) {
        console.error('[GET /api/roadmap/:userId] error:', error);
        res.status(500).json({ error: error.message });
    }
});

// ─── Fetch user stats (XP, streak, hours) ────────────────────────────────────
app.get("/api/user/stats/:userId", async (req, res) => {
    const { userId } = req.params;

    try {
        await ensureUserStats(userId);

        const { data, error } = await supabase
            .from('user_stats')
            .select('xp, streak, last_activity_date, total_hours_learned')
            .eq('user_id', userId)
            .single();

        if (error) throw error;
        res.json(data);
    } catch (error) {
        console.error('[GET /api/user/stats/:userId] error:', error);
        res.status(500).json({ error: error.message });
    }
});

// ─── Mark a topic as complete ─────────────────────────────────────────────────
// Now delegates ALL calculations to progressService.markTopicComplete
app.post("/api/progress/complete", async (req, res) => {
    const { userId, topicId, videoDurationSeconds } = req.body;

    if (!userId || !topicId) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    try {
        const result = await markTopicComplete(userId, topicId, videoDurationSeconds);

        if (result.alreadyCompleted) {
            return res.json({ success: true, message: "Already completed" });
        }

        console.log(
            `[POST /api/progress/complete] user=${userId} topic=${topicId}`,
            `XP=${result.xp} streak=${result.streak}`,
            result.phaseCompleted ? '🎉 PHASE COMPLETE' : ''
        );

        res.json({
            success: true,
            xp: result.xp,
            streak: result.streak,
            totalHoursLearned: result.totalHoursLearned,
            phaseCompleted: result.phaseCompleted,
            phaseBonusAwarded: result.phaseBonusAwarded,
        });
    } catch (error) {
        console.error('[POST /api/progress/complete] error:', error);
        res.status(500).json({ error: error.message });
    }
});

// ─── Mark an assignment as complete ─────────────────────────────────────────────
app.post("/api/assignments/complete", async (req, res) => {
    const { userId, assignmentId } = req.body;

    if (!userId || !assignmentId) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    try {
        const result = await markAssignmentComplete(userId, assignmentId);
        if (result.alreadyCompleted) {
            return res.json({ success: true, message: "Already completed" });
        }
        res.json({ success: true, xp: result.xp });
    } catch (error) {
        console.error('[POST /api/assignments/complete] error:', error);
        res.status(500).json({ error: error.message });
    }
});

// ─── Fetch notifications ──────────────────────────────────────────────────────
app.get("/api/notifications/:userId", async (req, res) => {
    const { userId } = req.params;
    try {
        const { data, error } = await supabase
            .from('notifications')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

        if (error) throw error;
        res.json(data);
    } catch (error) {
        console.error('[GET /api/notifications/:userId] error:', error);
        res.status(500).json({ error: error.message });
    }
});

// ─── Mark notifications as read ───────────────────────────────────────────────
app.post("/api/notifications/read", async (req, res) => {
    const { userId } = req.body;
    if (!userId) {
        return res.status(400).json({ error: "Missing required fields" });
    }
    try {
        const { error } = await supabase
            .from('notifications')
            .update({ is_read: true })
            .eq('user_id', userId)
            .eq('is_read', false);

        if (error) throw error;
        res.json({ success: true });
    } catch (error) {
        console.error('[POST /api/notifications/read] error:', error);
        res.status(500).json({ error: error.message });
    }
});

// ─── Mentor Usage Tracking ────────────────────────────────────────────────────
app.post("/api/mentor/usage", async (req, res) => {
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ error: "Missing required fields" });

    try {
        await ensureUserStats(userId);

        const { data, error } = await supabase
            .from('user_stats')
            .select('mentor_uses_today, last_mentor_use_date')
            .eq('user_id', userId)
            .single();

        if (error) throw error;

        // Use local YYYY-MM-DD for checking daily limit reset
        const todayStr = new Date().toISOString().split('T')[0];
        let uses = data.mentor_uses_today || 0;
        let lastDate = data.last_mentor_use_date;

        if (lastDate !== todayStr) {
            uses = 0;
            lastDate = todayStr;
        }

        if (uses >= 3) {
            return res.json({ allowed: false, remaining: 0 });
        }

        uses += 1;

        const { error: updateErr } = await supabase
            .from('user_stats')
            .update({ mentor_uses_today: uses, last_mentor_use_date: todayStr })
            .eq('user_id', userId);

        if (updateErr) throw updateErr;

        res.json({ allowed: true, remaining: 3 - uses });
    } catch (error) {
        console.error('[POST /api/mentor/usage] error:', error);
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`server is running on port ${PORT} and accessible on local network`);
});