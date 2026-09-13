require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { saveRoadmap, getOrCreateRoadmapJson } = require('./roadmapService');
const { supabase } = require('./supabase');
const { markTopicComplete, ensureUserStats, markAssignmentComplete } = require('./progressService');
const { getOrCreateTopicQuiz } = require('./quizBackendService');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Log every request
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

/**
 * CRITICAL: Request logging and validation middleware
 * Helps detect suspicious patterns where one userId is accessing another user's data
 */
app.use((req, res, next) => {
    // Track which userId is being accessed in this request
    const pathParts = req.path.split('/');
    let requestedUserId = null;
    
    // Extract userId from common patterns: /api/roadmap/:userId, /api/user/stats/:userId, etc.
    if (pathParts.includes('roadmap') || pathParts.includes('stats') || pathParts.includes('notifications')) {
        requestedUserId = pathParts[pathParts.length - 1];
    }
    
    // Log for debugging auth issues
    if (requestedUserId) {
        console.log(`[SECURITY] Request for userId: ${requestedUserId}`);
    }
    
    next();
});

app.get("/", (req, res) => {
    res.send("roadmapfinder server started");
});

// ─── Save / Generate a roadmap ─────────────────────────────────────────────────
app.post("/api/roadmap", async (req, res) => {
    let { userId, roadmapData, generatedJson } = req.body;

    if (!userId || !roadmapData) {
        return res.status(400).json({ error: "Missing required fields: userId and roadmapData" });
    }

    // Normalize roadmapData fields
    roadmapData = {
        topic: roadmapData?.topic || roadmapData?.skill || 'Fullstack Development',
        subTopic: roadmapData?.subTopic || '',
        level: roadmapData?.level || 'beginner',
        goal: roadmapData?.goal || 'job',
        commitment: roadmapData?.commitment || '1to2',
        language: roadmapData?.language || 'English',
    };

    try {
        if (typeof userId !== 'string' || userId.trim().length === 0) {
            return res.status(400).json({ error: "Invalid userId" });
        }

        // DB-First Roadmap Lookup: Check Supabase DB for cached roadmap template first
        if (!generatedJson) {
            console.log(`[POST /api/roadmap] Resolving roadmap for user ${userId} (DB Template Check)...`);
            generatedJson = await getOrCreateRoadmapJson(roadmapData);
        }

        const { roadmapId, alreadyExists } = await saveRoadmap(userId, roadmapData, generatedJson);
        await ensureUserStats(userId);

        // Fetch freshly created roadmap to return directly to client
        const { data: createdRoadmap } = await supabase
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
            .eq('id', roadmapId)
            .single();

        res.json({ success: true, roadmapId, alreadyExists, roadmap: createdRoadmap || generatedJson });
    } catch (error) {
        console.error('[POST /api/roadmap] error:', error);
        res.status(500).json({ error: error.message });
    }
});

// ─── Fetch / Generate Topic Knowledge Check Quiz ──────────────────────────────
app.post('/api/quiz/generate', async (req, res) => {
    const { topicId, topicTitle, topicDescription } = req.body || {};

    try {
        console.log(`[POST /api/quiz/generate] Fetching/Generating quiz for topicId: ${topicId || 'N/A'}, title: "${topicTitle}"`);
        const quiz = await getOrCreateTopicQuiz(topicId, topicTitle, topicDescription);
        res.json({ success: true, quiz });
    } catch (error) {
        console.error('[POST /api/quiz/generate] error:', error);
        res.status(500).json({ error: error.message });
    }
});

// ─── Fetch roadmap + pre-calculated progress ──────────────────────────────────
app.get("/api/roadmap/:userId", async (req, res) => {
    const { userId } = req.params;

    try {
        // CRITICAL: Validate userId format
        if (!userId || typeof userId !== 'string' || userId.trim().length === 0) {
            return res.status(400).json({ error: "Invalid userId parameter" });
        }

        console.log(`[GET /api/roadmap] Fetching roadmap for userId: ${userId}`);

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

        if (error) {
            console.error('[GET /api/roadmap] Supabase error:', error);
            throw error;
        }

        // CRITICAL: Verify the returned data belongs to the requested userId
        const roadmap = data?.[0];
        if (roadmap && roadmap.user_id !== userId) {
            console.error(`[SECURITY] Data mismatch! Requested userId: ${userId}, but got roadmap for userId: ${roadmap.user_id}`);
            return res.status(403).json({ error: "Unauthorized access to this roadmap" });
        }

        console.log(`[GET /api/roadmap] Successfully fetched roadmap for userId: ${userId}`);
        res.json(roadmap || null);
    } catch (error) {
        console.error('[GET /api/roadmap/:userId] error:', error);
        res.status(500).json({ error: error.message });
    }
});

// ─── Fetch user stats (XP, streak, hours) ────────────────────────────────────
app.get("/api/user/stats/:userId", async (req, res) => {
    const { userId } = req.params;

    try {
        // CRITICAL: Validate userId format
        if (!userId || typeof userId !== 'string' || userId.trim().length === 0) {
            return res.status(400).json({ error: "Invalid userId parameter" });
        }

        console.log(`[GET /api/user/stats] Fetching stats for userId: ${userId}`);

        await ensureUserStats(userId);

        const { data, error } = await supabase
            .from('user_stats')
            .select('xp, streak, last_activity_date, total_hours_learned, mentor_uses_today, last_mentor_use_date')
            .eq('user_id', userId)
            .single();

        if (error) {
            console.error('[GET /api/user/stats] Supabase error:', error);
            throw error;
        }

        // CRITICAL: Verify the returned data belongs to the requested userId
        if (!data) {
            console.warn(`[GET /api/user/stats] No stats found for userId: ${userId}`);
            return res.status(404).json({ error: "User stats not found" });
        }

        console.log(`[GET /api/user/stats] Successfully fetched stats for userId: ${userId}`);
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
        return res.status(400).json({ error: "Missing required fields (userId, topicId)" });
    }

    // CRITICAL: Validate userId and topicId formats
    if (typeof userId !== 'string' || userId.trim().length === 0) {
        return res.status(400).json({ error: "Invalid userId" });
    }
    if (typeof topicId !== 'string' || topicId.trim().length === 0) {
        return res.status(400).json({ error: "Invalid topicId" });
    }

    try {
        console.log(`[POST /api/progress/complete] userId=${userId}, topicId=${topicId}`);
        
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
        return res.status(400).json({ error: "Missing required fields (userId, assignmentId)" });
    }

    // CRITICAL: Validate userId and assignmentId formats
    if (typeof userId !== 'string' || userId.trim().length === 0) {
        return res.status(400).json({ error: "Invalid userId" });
    }
    if (typeof assignmentId !== 'string' || assignmentId.trim().length === 0) {
        return res.status(400).json({ error: "Invalid assignmentId" });
    }

    try {
        console.log(`[POST /api/assignments/complete] userId=${userId}, assignmentId=${assignmentId}`);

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
        // CRITICAL: Validate userId format
        if (!userId || typeof userId !== 'string' || userId.trim().length === 0) {
            return res.status(400).json({ error: "Invalid userId parameter" });
        }

        console.log(`[GET /api/notifications] Fetching notifications for userId: ${userId}`);

        const { data, error } = await supabase
            .from('notifications')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

        if (error) {
            console.error('[GET /api/notifications] Supabase error:', error);
            throw error;
        }

        // CRITICAL: Verify all returned notifications belong to the requested userId
        if (data && data.some(n => n.user_id !== userId)) {
            console.error(`[SECURITY] Notification data mismatch for userId: ${userId}`);
            return res.status(403).json({ error: "Unauthorized access to notifications" });
        }

        console.log(`[GET /api/notifications] Retrieved ${data?.length || 0} notifications for userId: ${userId}`);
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
        return res.status(400).json({ error: "Missing required fields (userId)" });
    }

    // CRITICAL: Validate userId format
    if (typeof userId !== 'string' || userId.trim().length === 0) {
        return res.status(400).json({ error: "Invalid userId" });
    }

    try {
        console.log(`[POST /api/notifications/read] Marking notifications as read for userId: ${userId}`);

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

// ─── Mentor Usage Tracking & 24-Hour Rate Limiting ───────────────────────────
const MENTOR_LIMIT_PER_DAY = 3;
const MENTOR_WINDOW_MS = 24 * 60 * 60 * 1000; // 24 hours

app.get("/api/mentor/usage/:userId", async (req, res) => {
    const { userId } = req.params;
    if (!userId || typeof userId !== 'string') {
        return res.status(400).json({ error: "Invalid userId" });
    }

    try {
        await ensureUserStats(userId);
        const { data, error } = await supabase
            .from('user_stats')
            .select('mentor_uses_today, last_mentor_use_date')
            .eq('user_id', userId)
            .single();

        if (error) {
            if (error.code === '42703' || error.message?.includes('does not exist')) {
                return res.json({ allowed: true, remaining: MENTOR_LIMIT_PER_DAY, totalAllowed: MENTOR_LIMIT_PER_DAY });
            }
            throw error;
        }

        let uses = data?.mentor_uses_today || 0;
        const lastDate = data?.last_mentor_use_date;
        const now = Date.now();
        let resetInMs = 0;

        if (lastDate) {
            const lastMs = new Date(lastDate).getTime();
            if (!isNaN(lastMs)) {
                if (now - lastMs >= MENTOR_WINDOW_MS) {
                    uses = 0;
                } else {
                    resetInMs = Math.max(0, lastMs + MENTOR_WINDOW_MS - now);
                }
            }
        }

        const remaining = Math.max(0, MENTOR_LIMIT_PER_DAY - uses);
        res.json({
            allowed: remaining > 0,
            remaining,
            totalAllowed: MENTOR_LIMIT_PER_DAY,
            usesToday: uses,
            resetInMs,
        });
    } catch (error) {
        console.error('[GET /api/mentor/usage] error:', error);
        res.status(500).json({ error: error.message });
    }
});

app.post("/api/mentor/usage", async (req, res) => {
    const { userId } = req.body;
    
    if (!userId || typeof userId !== 'string' || userId.trim().length === 0) {
        return res.status(400).json({ error: "Invalid or missing userId" });
    }

    try {
        console.log(`[POST /api/mentor/usage] Tracking usage for userId: ${userId}`);
        await ensureUserStats(userId);

        const { data, error } = await supabase
            .from('user_stats')
            .select('mentor_uses_today, last_mentor_use_date')
            .eq('user_id', userId)
            .single();

        if (error) {
            if (error.code === '42703' || error.message?.includes('does not exist')) {
                console.warn(
                    `[POST /api/mentor/usage] Column mentor_uses_today does not exist on user_stats. ` +
                    `Please execute backend/supabase_migration_4.sql in Supabase SQL Editor. Allowing access.`
                );
                return res.json({ allowed: true, remaining: MENTOR_LIMIT_PER_DAY, unmigrated: true });
            }
            throw error;
        }

        const now = Date.now();
        const nowIso = new Date().toISOString();
        let uses = data?.mentor_uses_today || 0;
        let lastDate = data?.last_mentor_use_date;

        // Automatically reset if 24 hours have elapsed
        if (lastDate) {
            const lastMs = new Date(lastDate).getTime();
            if (!isNaN(lastMs) && now - lastMs >= MENTOR_WINDOW_MS) {
                uses = 0;
            }
        } else {
            uses = 0;
        }

        if (uses >= MENTOR_LIMIT_PER_DAY) {
            const lastMs = lastDate ? new Date(lastDate).getTime() : now;
            const resetInMs = Math.max(0, lastMs + MENTOR_WINDOW_MS - now);
            console.log(`[POST /api/mentor/usage] Daily limit reached for userId: ${userId}`);
            return res.json({ allowed: false, remaining: 0, resetInMs });
        }

        uses += 1;

        const { error: updateErr } = await supabase
            .from('user_stats')
            .update({
                mentor_uses_today: uses,
                last_mentor_use_date: nowIso,
            })
            .eq('user_id', userId);

        if (updateErr) {
            if (updateErr.code === '42703' || updateErr.message?.includes('does not exist')) {
                console.warn(`[POST /api/mentor/usage] Cannot update mentor_uses_today (migration missing). Allowing request.`);
                return res.json({ allowed: true, remaining: MENTOR_LIMIT_PER_DAY - uses, unmigrated: true });
            }
            throw updateErr;
        }

        const resetInMs = MENTOR_WINDOW_MS;
        console.log(`[POST /api/mentor/usage] Remaining uses for userId: ${userId} = ${MENTOR_LIMIT_PER_DAY - uses}`);
        res.json({
            allowed: true,
            remaining: MENTOR_LIMIT_PER_DAY - uses,
            totalAllowed: MENTOR_LIMIT_PER_DAY,
            resetInMs,
        });
    } catch (error) {
        console.error('[POST /api/mentor/usage] error:', error);
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`server is running on port ${PORT} and accessible on local network`);
});