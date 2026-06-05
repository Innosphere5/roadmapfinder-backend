const { supabase } = require('./supabase');

/**
 * Saves a generated roadmap to Supabase using the new schema.
 * Returns { roadmapId, alreadyExists } — alreadyExists=true when a matching
 * active roadmap was found in the DB (AI call + DB write were skipped).
 *
 * @param {string} userId      - Clerk User ID
 * @param {Object} roadmapData - Metadata from onboarding (topic/skill, level, goal)
 * @param {Object} generatedJson - The JSON object from Groq (ignored when dedup hits)
 */
async function saveRoadmap(userId, roadmapData, generatedJson) {
  try {
    // ── 0. Deduplication guard ────────────────────────────────────────────────
    // If ANY roadmap exists for this user, we block generation (1 roadmap per user).
    const { data: anyRoadmap } = await supabase
      .from('roadmaps')
      .select('id')
      .eq('user_id', userId)
      .limit(1);

    if (anyRoadmap && anyRoadmap.length > 0) {
      console.log(
        `[roadmapService] Limit hit — roadmap ${anyRoadmap[0].id} already exists for user ${userId}. Strict limit of 1 roadmap per user enforced.`
      );
      return { roadmapId: anyRoadmap[0].id, alreadyExists: true, limitReached: true };
    }

    // 1. Ensure user exists in our users table
    const { data: existingUser, error: checkError } = await supabase
      .from('users')
      .select('id')
      .eq('id', userId)
      .single();

    if (!existingUser) {
      const { error: userError } = await supabase.from('users').upsert({
        id: userId,
        name: 'Learner', 
        email: `${userId}@roadmapfinder.ai`
      });

      if (userError) {
          console.error('Supabase RLS or Permission Error:', userError);
          // If RLS blocks us, we provide a clearer hint
          if (userError.code === '42501') {
              console.error('HINT: Use the SERVICE_ROLE_KEY in your backend .env to bypass RLS.');
          }
          throw new Error(`User synchronization failed: ${userError.message}`);
      }
    }

    // 1.5. Deactivate previous roadmaps so the new one becomes the sole active one
    await supabase
      .from('roadmaps')
      .update({ is_active: false })
      .eq('user_id', userId)
      .eq('is_active', true);

    // 2. Create Roadmap
    const { data: roadmap, error: rError } = await supabase
      .from('roadmaps')
      .insert({
        user_id: userId,
        skill: roadmapData.topic,
        level: roadmapData.level,
        goal: roadmapData.goal,
        language: roadmapData.language || 'english'
      })
      .select()
      .single();

    if (rError) throw rError;

    // 3. Create Phases and Topics
    const phasesData = generatedJson.modules || generatedJson.phases || [];
    console.log(`[roadmapService] Saving ${phasesData.length} phases for roadmap ${roadmap.id}...`);

    for (let i = 0; i < phasesData.length; i++) {
      const module = phasesData[i];
      
      const { data: phase, error: pError } = await supabase
        .from('phases')
        .insert({
          roadmap_id: roadmap.id,
          title: module.title || module.phase || module.name || `Phase ${i + 1}`,
          order_index: i,
          description: module.description || ''
        })
        .select()
        .single();

      if (pError) throw pError;

      // 4. Collect Assignments for this phase
      const allModuleAssignments = [...(module.assignments || module.projects || [])];
      const topicsList = module.topics || module.lessons || module.chapters || [];
      
      // Extract assignments nested inside topics
      for (let j = 0; j < topicsList.length; j++) {
        const topicData = topicsList[j];
        if (topicData && topicData.assignments && Array.isArray(topicData.assignments)) {
          allModuleAssignments.push(...topicData.assignments);
        }
      }

      // Bulk insert assignments
      if (allModuleAssignments.length > 0) {
        const assignmentsToInsert = allModuleAssignments.map((asm, aIdx) => ({
          phase_id: phase.id,
          title: asm.title || 'Assignment',
          problem: asm.problem || asm.description || '',
          requirements: Array.isArray(asm.requirements) ? asm.requirements : [asm.requirements || ''],
          expected_output: asm.expected_output || '',
          level: asm.level || 'beginner',
          order_index: aIdx
        }));

        const { error: asError } = await supabase.from('assignments').insert(assignmentsToInsert);
        if (asError) {
          console.error(`[roadmapService] Error inserting assignments for phase ${phase.id}:`, asError.message);
        }
      }

      // 5. Bulk insert topics
      if (topicsList.length > 0) {
        const topicsToInsert = topicsList.map((topicData, j) => {
          const topicTitle = typeof topicData === 'string' ? topicData : (topicData.title || topicData.name || `Topic ${j + 1}`);
          return {
            phase_id: phase.id,
            title: topicTitle,
            slug: topicTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            order_index: j,
            type: 'course',
            estimated_time: topicData.estimated_time || topicData.duration || module.duration || '1 hour'
          };
        });

        const { data: savedTopics, error: tError } = await supabase
          .from('topics')
          .insert(topicsToInsert)
          .select();

        if (tError) throw tError;

        // 6. Bulk insert videos for all topics in this phase
        const videosToInsert = [];
        
        for (let j = 0; j < topicsList.length; j++) {
          const topicData = topicsList[j];
          const topicTitle = typeof topicData === 'string' ? topicData : (topicData.title || topicData.name || `Topic ${j + 1}`);
          
          // Match input topic to the newly saved DB topic (by title and order_index)
          const savedTopic = savedTopics.find(st => st.order_index === j && st.title === topicTitle);
          if (!savedTopic) continue;

          const resources = topicData.resources || module.resources || topicData.links || module.links || [];
          if (resources.length > 0) {
            const videos = resources
              .filter(r => r && (r.type === 'video' || (r.url && (r.url.includes('youtube.com') || r.url.includes('youtu.be')))))
              .map((res, vIdx) => {
                  const youtubeId = extractYoutubeId(res.url);
                  return {
                      topic_id: savedTopic.id,
                      title: res.name || topicTitle,
                      youtube_id: youtubeId || 'dQw4w9WgXcQ', // fallback
                      order_index: vIdx,
                      duration: '0:00'
                  };
              });
            videosToInsert.push(...videos);
          }
        }

        if (videosToInsert.length > 0) {
          const { error: vError } = await supabase.from('videos').insert(videosToInsert);
          if (vError) console.error(`[roadmapService] Error inserting videos for phase ${phase.id}:`, vError.message);
        }
      }
    }

    console.log(`[roadmapService] Successfully saved roadmap ${roadmap.id}!`);
    return { roadmapId: roadmap.id, alreadyExists: false };
  } catch (error) {
    console.error('[roadmapService] Error saving roadmap:', error);
    throw error;
  }
}

function extractYoutubeId(url) {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

module.exports = { saveRoadmap };
