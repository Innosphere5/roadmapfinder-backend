const { supabase } = require('./supabase');
const { getTopicQuiz } = require('./quizData');

/**
 * DB-First & Deterministic Quiz Service (Zero AI API Calls)
 * 1. Checks Supabase `quizzes` table by topic_id
 * 2. Checks Supabase `quizzes` table by topic_title
 * 3. Falls back to deterministic pre-baked 3-question MCQ quiz from quizData
 * 4. Persists the pre-baked quiz to DB for subsequent hits
 */
async function getOrCreateTopicQuiz(topicId, topicTitle, topicDescription) {
  const normalizedTitle = (topicTitle || 'Topic Concept').trim();
  
  try {
    // ── Step 1: Query DB by topic_id ─────────────────────────────────────────
    if (topicId && typeof topicId === 'string' && topicId.trim().length > 0) {
      const { data: idRecords, error: idError } = await supabase
        .from('quizzes')
        .select('id, topic_id, topic_title, questions')
        .eq('topic_id', topicId)
        .limit(1);

      if (idRecords && idRecords.length > 0 && Array.isArray(idRecords[0].questions) && idRecords[0].questions.length > 0) {
        console.log(`[quizBackendService] ⚡ Quiz cache HIT (by topic_id) for: "${normalizedTitle}" (ID: ${topicId})`);
        return {
          questions: idRecords[0].questions,
          cached: true,
          quizId: idRecords[0].id,
        };
      }
    }

    // ── Step 2: Query DB by topic_title ──────────────────────────────────────
    const { data: titleRecords, error: titleError } = await supabase
      .from('quizzes')
      .select('id, topic_id, topic_title, questions')
      .eq('topic_title', normalizedTitle)
      .limit(1);

    if (titleRecords && titleRecords.length > 0 && Array.isArray(titleRecords[0].questions) && titleRecords[0].questions.length > 0) {
      console.log(`[quizBackendService] ⚡ Quiz cache HIT (by topic_title) for: "${normalizedTitle}"`);
      return {
        questions: titleRecords[0].questions,
        cached: true,
        quizId: titleRecords[0].id,
      };
    }

    // ── Step 3: Use deterministic pre-baked quiz (0 AI calls) ─────────────────
    console.log(`[quizBackendService] ⚡ Serving pre-baked deterministic quiz for: "${normalizedTitle}" (0 AI calls)`);
    const prebakedQuiz = getTopicQuiz(normalizedTitle);

    if (prebakedQuiz && Array.isArray(prebakedQuiz.questions) && prebakedQuiz.questions.length > 0) {
      const quizPayload = {
        topic_title: normalizedTitle,
        questions: prebakedQuiz.questions,
        updated_at: new Date().toISOString(),
      };

      if (topicId && typeof topicId === 'string' && topicId.trim().length > 0) {
        quizPayload.topic_id = topicId;
      }

      try {
        const { data: insertedData } = await supabase
          .from('quizzes')
          .upsert(quizPayload, { onConflict: topicId ? 'topic_id' : undefined })
          .select()
          .single();

        return {
          questions: prebakedQuiz.questions,
          cached: true,
          quizId: insertedData?.id || null,
        };
      } catch (insertErr) {
        console.warn('[quizBackendService] Failed to cache pre-baked quiz to DB:', insertErr.message);
      }

      return prebakedQuiz;
    }

    return getTopicQuiz(normalizedTitle);
  } catch (error) {
    console.error('[quizBackendService] Error in getOrCreateTopicQuiz:', error.message);
    return getTopicQuiz(normalizedTitle);
  }
}

module.exports = { getOrCreateTopicQuiz };

