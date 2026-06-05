/**
 * progressService.js
 *
 * All progress-related database logic lives here:
 *   - Ensure a user_stats row exists for the user
 *   - Record a completed topic (insert into user_progress)
 *   - Recalculate XP, streak, hours-learned, phase completion and overall %
 *   - Persist every derived value back to Supabase so the frontend
 *     can simply READ columns — no client-side math needed.
 *
 * XP Rules
 *   +100 XP  per topic completion
 *   +500 XP  phase completion bonus
 *
 * Streak Rules
 *   last_activity_date = today  → keep current streak (already counted today)
 *   last_activity_date = yesterday → increment streak
 *   anything older (or null)    → reset to 1
 */

const { supabase } = require('./supabase');

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Return the ISO date string (YYYY-MM-DD) for a given Date, in local time. */
function toDateStr(date = new Date()) {
  return date.toISOString().split('T')[0];
}

/** Parse an estimated_time string → numeric hours (float). */
function parseEstimatedHours(str = '') {
  if (!str) return 0;
  const lower = str.toLowerCase();
  const num = parseFloat(lower) || 0;
  if (lower.includes('min')) return num / 60;
  return num; // assume hours
}

// ─── Ensure user_stats row ────────────────────────────────────────────────────

/**
 * Upserts a user_stats row so we always have a record to UPDATE against.
 * Called once per /api/progress/complete request before any calculations.
 */
async function ensureUserStats(userId) {
  const { error } = await supabase
    .from('user_stats')
    .upsert(
      {
        user_id: userId,
        xp: 0,
        streak: 0,
        last_activity_date: null,
        total_hours_learned: 0,
      },
      {
        onConflict: 'user_id',
        ignoreDuplicates: true, // don't overwrite existing real values
      }
    );

  if (error) {
    console.error('[progressService] ensureUserStats error:', error);
    throw new Error(`ensureUserStats failed: ${error.message}`);
  }
}

// ─── Mark topic complete & recalculate ───────────────────────────────────────

/**
 * Core function called by POST /api/progress/complete.
 *
 * Steps:
 *  1. Guard: if already completed, return early.
 *  2. Fetch topic metadata (estimated_time, phase_id).
 *  3. Insert user_progress record.
 *  4. Update XP, hours-learned and streak in user_stats.
 *  5. Check if the topic's phase is now fully complete.
 *     → If yes: award phase bonus XP, mark phase complete, advance current_phase_idx.
 *  6. Recalculate overall_percent and completed_topics on the roadmap row.
 *
 * @returns {Object} Updated stats snapshot (xp, streak, overallPercent, …)
 */
async function markTopicComplete(userId, topicId, videoDurationSeconds = 0) {
  // ── 1. Guard: already completed? ──────────────────────────────────────────
  const { data: existing } = await supabase
    .from('user_progress')
    .select('id')
    .eq('user_id', userId)
    .eq('topic_id', topicId)
    .maybeSingle();

  if (existing) {
    console.log(`[progressService] topic ${topicId} already completed by ${userId}`);
    return { alreadyCompleted: true };
  }

  // ── 2. Fetch topic metadata ────────────────────────────────────────────────
  const { data: topic, error: topicErr } = await supabase
    .from('topics')
    .select('id, estimated_time, phase_id')
    .eq('id', topicId)
    .single();

  if (topicErr || !topic) {
    throw new Error(`Topic not found: ${topicId}`);
  }

  const topicHours = videoDurationSeconds > 0 
    ? videoDurationSeconds / 3600 
    : parseEstimatedHours(topic.estimated_time);

  // ── 3. Insert user_progress ────────────────────────────────────────────────
  const completedAt = new Date().toISOString();
  const { error: insertErr } = await supabase
    .from('user_progress')
    .insert({ user_id: userId, topic_id: topicId, completed_at: completedAt });

  if (insertErr) throw new Error(`Failed to insert progress: ${insertErr.message}`);

  // ── 4. Update user_stats: XP, hours, streak ───────────────────────────────
  await ensureUserStats(userId);

  const { data: stats, error: statsErr } = await supabase
    .from('user_stats')
    .select('xp, streak, last_activity_date, total_hours_learned')
    .eq('user_id', userId)
    .single();

  if (statsErr) throw new Error(`Failed to fetch user_stats: ${statsErr.message}`);

  const todayStr = toDateStr();
  const yesterdayStr = toDateStr(new Date(Date.now() - 86_400_000));

  let newStreak = stats.streak ?? 0;
  const lastDate = stats.last_activity_date;

  if (lastDate === todayStr) {
    // Already logged something today — streak unchanged
  } else if (lastDate === yesterdayStr) {
    // Consecutive day — increment
    newStreak += 1;
  } else {
    // Gap or first ever activity — reset to 1
    newStreak = 1;
  }

  const newXp = (stats.xp ?? 0) + 100;
  const newHours = (stats.total_hours_learned ?? 0) + topicHours;

  const { error: updateStatsErr } = await supabase
    .from('user_stats')
    .update({
      xp: newXp,
      streak: newStreak,
      last_activity_date: todayStr,
      total_hours_learned: newHours,
    })
    .eq('user_id', userId);

  if (updateStatsErr) throw new Error(`Failed to update user_stats: ${updateStatsErr.message}`);

  console.log(
    `[progressService] user ${userId}: +100 XP (total ${newXp}), streak ${newStreak}, hours ${newHours.toFixed(2)}`
  );

  // ── 5. Phase completion check ──────────────────────────────────────────────
  const phaseId = topic.phase_id;
  let phaseBonusAwarded = false;

  // Fetch all topics in this phase
  const { data: phaseTopics, error: ptErr } = await supabase
    .from('topics')
    .select('id')
    .eq('phase_id', phaseId);

  if (ptErr) throw new Error(`Failed to fetch phase topics: ${ptErr.message}`);

  const allTopicIds = phaseTopics.map((t) => t.id);

  // Fetch all completed topics (for this user) that belong to this phase
  const { data: completedRows, error: cErr } = await supabase
    .from('user_progress')
    .select('topic_id')
    .eq('user_id', userId)
    .in('topic_id', allTopicIds);

  if (cErr) throw new Error(`Failed to fetch phase progress: ${cErr.message}`);

  const completedInPhase = completedRows.map((r) => r.topic_id);
  const isPhaseComplete = allTopicIds.every((id) => completedInPhase.includes(id));

  if (isPhaseComplete) {
    console.log(`[progressService] Phase ${phaseId} fully completed by user ${userId} — awarding bonus XP`);

    // Award +500 phase-bonus XP
    const { error: bonusErr } = await supabase
      .from('user_stats')
      .update({ xp: newXp + 500 })
      .eq('user_id', userId);

    if (bonusErr) console.error('[progressService] Phase bonus XP error:', bonusErr);
    else phaseBonusAwarded = true;

    // Mark phase as completed
    const { error: phaseErr } = await supabase
      .from('phases')
      .update({ is_completed: true, completed_at: completedAt })
      .eq('id', phaseId);

    if (phaseErr) console.error('[progressService] Phase update error:', phaseErr);

    // Advance current_phase_idx on the roadmap
    const { data: phaseRow } = await supabase
      .from('phases')
      .select('roadmap_id, order_index')
      .eq('id', phaseId)
      .single();

    if (phaseRow) {
      const { data: roadmapRow } = await supabase
        .from('roadmaps')
        .select('current_phase_idx')
        .eq('id', phaseRow.roadmap_id)
        .single();

      const currentIdx = roadmapRow?.current_phase_idx ?? 0;
      if (phaseRow.order_index >= currentIdx) {
        await supabase
          .from('roadmaps')
          .update({ current_phase_idx: phaseRow.order_index + 1 })
          .eq('id', phaseRow.roadmap_id);
      }
    }
  }

  // ── 6. Recalculate overall roadmap progress ────────────────────────────────
  // Find the roadmap for this user that is active
  const { data: roadmap, error: rmErr } = await supabase
    .from('roadmaps')
    .select('id')
    .eq('user_id', userId)
    .eq('is_active', true)
    .maybeSingle();

  if (!rmErr && roadmap) {
    await recalculateRoadmapProgress(userId, roadmap.id);
  }

  // ── Return updated snapshot ────────────────────────────────────────────────
  const finalXp = phaseBonusAwarded ? newXp + 500 : newXp;
  return {
    alreadyCompleted: false,
    xp: finalXp,
    streak: newStreak,
    totalHoursLearned: parseFloat(newHours.toFixed(2)),
    phaseCompleted: isPhaseComplete,
    phaseBonusAwarded,
  };
}

// ─── Recalculate overall roadmap progress ────────────────────────────────────

/**
 * Counts all topics in the roadmap and compares against
 * user_progress records to derive overallPercent and completedTopics,
 * then persists them to the roadmaps row.
 */
async function recalculateRoadmapProgress(userId, roadmapId) {
  try {
    // Get total topics via phases
    const { data: phases } = await supabase
      .from('phases')
      .select('id')
      .eq('roadmap_id', roadmapId);

    if (!phases || phases.length === 0) return;

    const phaseIds = phases.map((p) => p.id);

    const { data: allTopics } = await supabase
      .from('topics')
      .select('id')
      .in('phase_id', phaseIds);

    if (!allTopics || allTopics.length === 0) return;

    const totalTopics = allTopics.length;
    const allTopicIds = allTopics.map((t) => t.id);

    const { data: completedRows } = await supabase
      .from('user_progress')
      .select('topic_id')
      .eq('user_id', userId)
      .in('topic_id', allTopicIds);

    const completedTopics = completedRows ? completedRows.length : 0;
    const overallPercent = Math.round((completedTopics / totalTopics) * 100);

    // Count completed phases
    const { data: completedPhases } = await supabase
      .from('phases')
      .select('id')
      .eq('roadmap_id', roadmapId)
      .eq('is_completed', true);

    const completedPhasesCount = completedPhases ? completedPhases.length : 0;

    await supabase
      .from('roadmaps')
      .update({
        overall_percent: overallPercent,
        completed_topics: completedTopics,
        completed_phases: completedPhasesCount,
      })
      .eq('id', roadmapId);

    console.log(
      `[progressService] roadmap ${roadmapId}: ${completedTopics}/${totalTopics} topics (${overallPercent}%)`
    );
  } catch (err) {
    console.error('[progressService] recalculateRoadmapProgress error:', err);
  }
}

// ─── Mark assignment complete ────────────────────────────────────────────────
async function markAssignmentComplete(userId, assignmentId) {
  // 1. Guard: already completed?
  const { data: existing } = await supabase
    .from('user_assignments')
    .select('id')
    .eq('user_id', userId)
    .eq('assignment_id', assignmentId)
    .maybeSingle();

  if (existing) {
    return { alreadyCompleted: true };
  }

  // 2. Insert user_assignments
  const completedAt = new Date().toISOString();
  const { error: insertErr } = await supabase
    .from('user_assignments')
    .insert({ user_id: userId, assignment_id: assignmentId, completed_at: completedAt });

  if (insertErr) throw new Error(`Failed to record assignment: ${insertErr.message}`);

  // 3. Update user_stats: add XP (e.g., +200 for assignments)
  await ensureUserStats(userId);
  const { data: stats } = await supabase
    .from('user_stats')
    .select('xp')
    .eq('user_id', userId)
    .single();
  
  const newXp = (stats?.xp ?? 0) + 200;
  await supabase.from('user_stats').update({ xp: newXp }).eq('user_id', userId);

  // 4. Create Mentor Notification
  // Fetch assignment title
  const { data: assignment } = await supabase
    .from('assignments')
    .select('title')
    .eq('id', assignmentId)
    .single();

  const title = assignment?.title || 'an assignment';
  
  await supabase.from('notifications').insert({
    user_id: userId,
    title: 'Outstanding Work!',
    message: `You just completed "${title}". Keep up the great consistency, you're doing amazing! +200 XP added.`,
    type: 'MENTOR'
  });

  return { alreadyCompleted: false, xp: newXp };
}

module.exports = { markTopicComplete, ensureUserStats, recalculateRoadmapProgress, markAssignmentComplete };
