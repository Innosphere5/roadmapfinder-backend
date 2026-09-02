const { supabase } = require('./supabase');
const { generateTopicQuizOnBackend } = require('./services/aiService');

/**
 * DB-First Quiz Service
 * Looks up existing quiz in Supabase by topicId or topicTitle.
 * If found, returns the stored questions directly without calling external AI APIs.
 * If not found, calls AI service, persists the generated quiz into Supabase DB, and returns it.
 */
async function getOrCreateTopicQuiz(topicId, topicTitle, topicDescription) {
  const normalizedTitle = (topicTitle || 'Topic Concept').trim();
  
  try {
    // ── Step 1: Query DB for existing quiz ───────────────────────────────────
    let query = supabase.from('quizzes').select('id, topic_id, topic_title, questions');

    if (topicId && typeof topicId === 'string' && topicId.trim().length > 0) {
      query = query.eq('topic_id', topicId);
    } else {
      query = query.eq('topic_title', normalizedTitle);
    }

    const { data: existingRecords, error: selectError } = await query.limit(1);

    if (selectError) {
      console.warn('[quizBackendService] Warning: Error checking DB for cached quiz:', selectError.message);
    }

    const cachedQuiz = existingRecords?.[0];
    if (cachedQuiz && Array.isArray(cachedQuiz.questions) && cachedQuiz.questions.length > 0) {
      console.log(`[quizBackendService] Quiz cache HIT in DB for topic: "${normalizedTitle}" (topicId: ${topicId || 'N/A'})`);
      return {
        questions: cachedQuiz.questions,
        cached: true,
        quizId: cachedQuiz.id,
      };
    }

    // ── Step 2: Cache Miss - Generate quiz via AI ─────────────────────────────
    console.log(`[quizBackendService] Quiz cache MISS for topic: "${normalizedTitle}". Generating via AI...`);
    const generatedQuiz = await generateTopicQuizOnBackend(normalizedTitle, topicDescription);

    if (generatedQuiz && Array.isArray(generatedQuiz.questions) && generatedQuiz.questions.length > 0) {
      // ── Step 3: Persist generated quiz in DB ────────────────────────────────
      const quizPayload = {
        topic_title: normalizedTitle,
        questions: generatedQuiz.questions,
        updated_at: new Date().toISOString(),
      };

      if (topicId && typeof topicId === 'string' && topicId.trim().length > 0) {
        quizPayload.topic_id = topicId;
      }

      const { data: insertedData, error: insertError } = await supabase
        .from('quizzes')
        .upsert(quizPayload, { onConflict: topicId ? 'topic_id' : undefined })
        .select()
        .single();

      if (insertError) {
        console.error('[quizBackendService] Error persisting generated quiz to DB:', insertError.message);
      } else {
        console.log(`[quizBackendService] Successfully stored generated quiz in DB for topic: "${normalizedTitle}" (ID: ${insertedData?.id || 'saved'})`);
      }
    }

    return generatedQuiz;
  } catch (error) {
    console.error('[quizBackendService] Error in getOrCreateTopicQuiz:', error.message);
    // Fallback to generating or static fallback if error occurs
    return await generateTopicQuizOnBackend(normalizedTitle, topicDescription);
  }
}

module.exports = { getOrCreateTopicQuiz };
