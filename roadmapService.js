const { supabase } = require('./supabase');
const { enforceCuratedUrls } = require('./services/aiService');
const { getTopicQuiz } = require('./quizData');
const { getPrebakedTemplate } = require('./templateData');

/**
 * Resolves topic to standard category key.
 */
function resolveCategoryKey(topic) {
  const norm = (topic || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  if (norm.includes('genai') || norm.includes('generativeai') || norm.includes('ai') || norm.includes('machinelearning') || norm.includes('llm') || norm.includes('prompt')) {
    return 'genai';
  }
  if (norm.includes('frontend') || norm.includes('react') || norm.includes('vue') || norm.includes('angular') || norm.includes('tailwind') || norm.includes('nextjs')) {
    return 'frontend';
  }
  if (norm.includes('backend') || norm.includes('node') || norm.includes('express') || norm.includes('python') || norm.includes('java') || norm.includes('golang') || norm.includes('database') || norm.includes('sql') || norm.includes('mongodb')) {
    return 'backend';
  }
  if (norm.includes('systemdesign') || norm.includes('system') || norm.includes('architecture') || norm.includes('microservices') || norm.includes('scalability')) {
    return 'systemdesign';
  }
  if (norm.includes('dsa') || norm.includes('datastructure') || norm.includes('algorithm') || norm.includes('leetcode')) {
    return 'dsa';
  }
  if (norm.includes('fullstack') || norm.includes('web') || norm.includes('software')) {
    return 'fullstack';
  }
  return 'fullstack';
}

/**
 * Category-scoped default video fallback map (NO generic fallback links).
 */
const CATEGORY_DEFAULT_VIDEOS = {
  genai: 'https://youtu.be/vwncYfhxbR0',       // Gen AI Full Course Part 1 - Sheryians
  frontend: 'https://youtu.be/CgkZ7MvWUAA',     // React & Modern Frontend
  backend: 'https://youtu.be/KOutPbKc9UM',      // Node & Express Backend
  systemdesign: 'https://youtu.be/lFeYU31TnQ8', // System Design for Beginners - Piyush Garg
  dsa: 'https://youtu.be/mj4kU-XDI3I',          // Data Structures and Algorithms in Python - Coding With Sagar
  fullstack: 'https://youtu.be/y2kg3MOk1sY',    // Fullstack Web Foundations
};

/**
 * DB-First Roadmap Template Caching:
 * Looks up existing roadmap template in Supabase DB by (category, level, language).
 * Priority 1: Check `roadmap_templates` table.
 * Priority 2: Reconstruct JSON template from existing completed roadmaps in `roadmaps` DB table.
 * If cache HIT: returns DB template immediately (<15ms, 0 AI calls).
 * If cache MISS: calls AI generation pipeline, persists into Supabase DB, and returns.
 */
const MINIMUM_MODULES = {
  fullstack: 8,
  systemdesign: 6,
  dsa: 2,
  genai: 5
};

const EXPECTED_MODULES = {
  fullstack: 8,
  systemdesign: 14,
  dsa: 2,
  genai: 5
};

async function getOrCreateRoadmapJson(roadmapData) {
  const category = resolveCategoryKey(roadmapData.topic);
  const level = (roadmapData.level || 'beginner').toLowerCase();
  const language = (roadmapData.language || 'English').toLowerCase();
  const minReq = MINIMUM_MODULES[category] || 2;

  try {
    // ── Layer 1: Check Supabase roadmap_templates table ───────────────────────
    const { data: cachedTemplates, error: cacheErr } = await supabase
      .from('roadmap_templates')
      .select('roadmap_json')
      .eq('category', category)
      .eq('level', level)
      .eq('language', language)
      .limit(1);

    if (cachedTemplates && cachedTemplates.length > 0 && cachedTemplates[0].roadmap_json) {
      const cachedJson = cachedTemplates[0].roadmap_json;
      const mods = cachedJson.modules || cachedJson.phases || [];
      const isValid = mods.length >= minReq;
      if (isValid) {
        console.log(`[roadmapService] ⚡ Supabase DB Template HIT (Layer 1)! Category: "${category}", Level: "${level}" (${mods.length} modules)`);
        return enforceCuratedUrls(cachedJson, roadmapData);
      }
      console.warn(`[roadmapService] ⚠️ Stale/Truncated DB Template HIT (${mods.length}/${minReq} modules) for category "${category}". Bypassing cache...`);
    }


    // ── Layer 1b: Fallback lookup in roadmap_templates by (category, language) ──
    const { data: langTemplates } = await supabase
      .from('roadmap_templates')
      .select('roadmap_json')
      .eq('category', category)
      .eq('language', language)
      .limit(1);

    if (langTemplates && langTemplates.length > 0 && langTemplates[0].roadmap_json) {
      const cachedJson = langTemplates[0].roadmap_json;
      const mods = cachedJson.modules || cachedJson.phases || [];
      const isValid = expectedCount ? mods.length === expectedCount : mods.length >= minReq;
      if (isValid) {
        console.log(`[roadmapService] ⚡ Supabase DB Template HIT (Layer 1b - language match)! Category: "${category}", Language: "${language}" (${mods.length} modules)`);
        return enforceCuratedUrls(cachedJson, roadmapData);
      }
    }

    // ── Layer 1c: Fallback lookup in roadmap_templates by category only ──────────
    const { data: catTemplates } = await supabase
      .from('roadmap_templates')
      .select('roadmap_json')
      .eq('category', category)
      .limit(1);

    if (catTemplates && catTemplates.length > 0 && catTemplates[0].roadmap_json) {
      const cachedJson = catTemplates[0].roadmap_json;
      const mods = cachedJson.modules || cachedJson.phases || [];
      const isValid = expectedCount ? mods.length === expectedCount : mods.length >= minReq;
      if (isValid) {
        console.log(`[roadmapService] ⚡ Supabase DB Template HIT (Layer 1c - category match)! Category: "${category}" (${mods.length} modules)`);
        return enforceCuratedUrls(cachedJson, roadmapData);
      }
    }

    // ── Layer 2: Fallback lookup in existing Supabase roadmaps DB table ───────
    const { data: dbRoadmaps } = await supabase
      .from('roadmaps')
      .select(`
        id, skill, level, language,
        phases (
          title, order_index, description,
          assignments ( title, problem, requirements, expected_output, level ),
          topics (
            title, estimated_time,
            videos ( title, youtube_id )
          )
        )
      `)
      .eq('level', level)
      .limit(20);

    if (dbRoadmaps && dbRoadmaps.length > 0) {
      // Find roadmap matching category
      const matchedDbRoadmap = dbRoadmaps.find(r => resolveCategoryKey(r.skill) === category);
      if (matchedDbRoadmap && Array.isArray(matchedDbRoadmap.phases) && matchedDbRoadmap.phases.length > 0) {
        const sortedPhases = [...matchedDbRoadmap.phases].sort((a, b) => (a.order_index || 0) - (b.order_index || 0));
        const isPhaseCountValid = expectedCount ? sortedPhases.length === expectedCount : sortedPhases.length >= minReq;
        if (isPhaseCountValid) {
          console.log(`[roadmapService] ⚡ Supabase DB Template HIT (Layer 2 - roadmaps DB table)! Category: "${category}" (${sortedPhases.length} phases)`);
          
          const defaultCategoryVideo = CATEGORY_DEFAULT_VIDEOS[category] || CATEGORY_DEFAULT_VIDEOS.fullstack;
          const defaultId = extractYoutubeId(defaultCategoryVideo) || 'XpYC980Ft1U';

          // Reconstruct valid roadmap JSON structure
          const modules = sortedPhases.map((p, idx) => ({
            id: idx + 1,
            title: p.title,
            description: p.description || '',
            duration: '2 Weeks',
            topics: (p.topics || []).map(t => {
              const videoObj = t.videos?.[0];
              const youtubeId = videoObj?.youtube_id || defaultId;
              return {
                title: t.title,
                description: `Comprehensive guide covering ${t.title}.`,
                difficulty: level,
                estimated_time: t.estimated_time || '2 hours',
                outcome: `Mastery in ${t.title}`,
                resources: [{
                  name: videoObj?.title || t.title,
                  url: `https://youtu.be/${youtubeId}`,
                  type: 'video'
                }]
              };
            }),
            assignments: (p.assignments || []).map(a => ({
              id: idx + 1,
              title: a.title,
              problem: a.problem,
              requirements: a.requirements || [],
              expected_output: a.expected_output,
              level: a.level || level
            }))
          }));

          const templateJson = {
            title: `Comprehensive ${roadmapData.topic || category} Roadmap`,
            description: `Learning path for ${roadmapData.topic || category}`,
            estimatedDuration: '12 Weeks',
            level,
            goal: roadmapData.goal || 'job',
            modules
          };

          return enforceCuratedUrls(templateJson, roadmapData);
        }
        console.warn(`[roadmapService] ⚠️ Stale DB Roadmap (${sortedPhases.length}/${expectedCount || minReq} phases). Bypassing Layer 2 cache...`);
      }
    }

    // ── Layer 3: Deterministic Pre-Baked Template Fallback (ZERO AI Calls) ─────
    console.log(`[roadmapService] ⚡ Serving pre-baked template for category: "${category}" (ZERO AI calls)`);
    const fallbackTemplate = getPrebakedTemplate(category, language, level);
    return enforceCuratedUrls(fallbackTemplate, roadmapData);
  } catch (err) {
    console.error('[roadmapService] Error in getOrCreateRoadmapJson:', err.message);
    const fallbackTemplate = getPrebakedTemplate(category, language, level);
    return enforceCuratedUrls(fallbackTemplate, roadmapData);
  }
}

/**
 * Saves a generated roadmap to Supabase using the new schema.
 * Returns { roadmapId, alreadyExists } — alreadyExists=true when a matching
 * active roadmap was found in the DB.
 */
async function saveRoadmap(userId, roadmapData, generatedJson) {
  try {
    // ── 0. Deduplication guard ────────────────────────────────────────────────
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

    // 1. Ensure user exists in users table
    const { data: existingUser } = await supabase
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
          console.error('Supabase user upsert error:', userError);
          throw new Error(`User synchronization failed: ${userError.message}`);
      }
    }

    // 1.5. Deactivate previous roadmaps
    await supabase
      .from('roadmaps')
      .update({ is_active: false })
      .eq('user_id', userId)
      .eq('is_active', true);

    // 2. Create Roadmap
    const category = resolveCategoryKey(roadmapData.topic);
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

    // 3. Create Phases, Assignments, Topics & Videos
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

      // 4. Ensure EXACTLY ONE assignment per phase
      let phaseAssignment = null;
      const phaseAssignments = module.assignments || module.projects || [];
      if (phaseAssignments.length > 0) {
        phaseAssignment = phaseAssignments[0];
      } else {
        const topicsList = module.topics || module.lessons || module.chapters || [];
        for (let j = 0; j < topicsList.length; j++) {
          const topicData = topicsList[j];
          if (topicData?.assignments?.length > 0) {
            phaseAssignment = topicData.assignments[0];
            break;
          }
        }
      }
      
      if (!phaseAssignment) {
        phaseAssignment = {
          title: `${module.title || module.phase || `Phase ${i + 1}`} - Practical Assignment`,
          problem: `Complete practical exercises covering all topics in ${module.title || module.phase || `Phase ${i + 1}`}. Apply all learned concepts.`,
          requirements: ['Implement the solution', 'Follow coding best practices', 'Test your code'],
          expected_output: 'Working code or project submission',
          level: 'beginner'
        };
      }

      const { error: asError } = await supabase.from('assignments').insert({
        phase_id: phase.id,
        title: phaseAssignment.title || `${module.title || module.phase || `Phase ${i + 1}`} Assignment`,
        problem: phaseAssignment.problem || phaseAssignment.description || '',
        requirements: Array.isArray(phaseAssignment.requirements) 
          ? phaseAssignment.requirements 
          : [phaseAssignment.requirements || 'Complete the assignment'],
        expected_output: phaseAssignment.expected_output || 'Submission of completed work',
        level: phaseAssignment.level || 'beginner',
        order_index: 0
      });

      if (asError) {
        console.error(`[roadmapService] Error inserting assignment for phase ${phase.id}:`, asError.message);
      }

      // 5. Bulk insert topics
      const topicsList = module.topics || module.lessons || module.chapters || [];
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

        // 5.1 Pre-populate quizzes for topics in this phase from template or quizData (0 AI calls)
        const quizzesToInsert = [];
        for (let j = 0; j < topicsList.length; j++) {
          const topicData = topicsList[j];
          const topicTitle = typeof topicData === 'string' ? topicData : (topicData.title || topicData.name || `Topic ${j + 1}`);
          const savedTopic = savedTopics.find(st => st.order_index === j && st.title === topicTitle);
          if (!savedTopic) continue;

          let questions = topicData.quiz?.questions;
          if (!questions || !Array.isArray(questions) || questions.length === 0) {
            const fallbackQ = getTopicQuiz(savedTopic.title);
            questions = fallbackQ?.questions || [];
          }

          if (questions.length > 0) {
            quizzesToInsert.push({
              topic_id: savedTopic.id,
              topic_title: savedTopic.title,
              questions: questions,
              updated_at: new Date().toISOString()
            });
          }
        }

        if (quizzesToInsert.length > 0) {
          const { error: qError } = await supabase
            .from('quizzes')
            .upsert(quizzesToInsert, { onConflict: 'topic_id' });
          if (qError) {
            console.error(`[roadmapService] Error inserting quizzes for phase ${phase.id}:`, qError.message);
          } else {
            console.log(`[roadmapService] ⚡ Pre-populated ${quizzesToInsert.length} quizzes for phase ${phase.id} (0 AI calls)`);
          }
        }

        // 6. Bulk insert videos for all topics in this phase (STRICT Category Matching)
        const videosToInsert = [];
        const defaultCategoryVideo = CATEGORY_DEFAULT_VIDEOS[category] || CATEGORY_DEFAULT_VIDEOS.fullstack;
        
        for (let j = 0; j < topicsList.length; j++) {
          const topicData = topicsList[j];
          const topicTitle = typeof topicData === 'string' ? topicData : (topicData.title || topicData.name || `Topic ${j + 1}`);
          
          const savedTopic = savedTopics.find(st => st.order_index === j && st.title === topicTitle);
          if (!savedTopic) continue;

          let resources = topicData.resources || module.resources || topicData.links || module.links || [];
          
          if (resources.length === 0) {
            const directUrl =
              topicData.url ||
              topicData.link ||
              topicData.youtubeUrl ||
              topicData.youtube_url ||
              (topicData.youtubeId ? `https://youtu.be/${topicData.youtubeId}` : null) ||
              (topicData.youtube_id ? `https://youtu.be/${topicData.youtube_id}` : null);

            if (directUrl) {
              resources = [{ name: topicTitle, url: directUrl, type: 'video' }];
            } else {
              // Guaranteed category-specific video fallback
              resources = [{ name: topicTitle, url: defaultCategoryVideo, type: 'video' }];
            }
          }

          const videos = resources
            .map((res, vIdx) => {
                const url = res.url || res.link || (typeof res === 'string' ? res : defaultCategoryVideo);
                const youtubeId = extractYoutubeId(url) || extractYoutubeId(defaultCategoryVideo) || 'd4yCWBGFCEs';
                return {
                    topic_id: savedTopic.id,
                    title: res.name || topicTitle,
                    youtube_id: youtubeId,
                    order_index: vIdx,
                    duration: topicData.estimated_time || '20 min'
                };
            });

          if (videos.length > 0) {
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
  if (!url || typeof url !== 'string') return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

module.exports = { saveRoadmap, getOrCreateRoadmapJson };
