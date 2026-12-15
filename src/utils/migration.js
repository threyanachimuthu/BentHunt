import { evaluateNewAchievements } from './gamification.js';
import { normalizeState } from './storage.js';

export function hasMeaningfulProgress(state) {
  if (!state) return false;
  return (
    (state.totalXp || 0) > 0 ||
    (state.totalAttempted || 0) > 0 ||
    (Array.isArray(state.quizHistory) && state.quizHistory.length > 0) ||
    (Array.isArray(state.unlockedAchievements) && state.unlockedAchievements.length > 0) ||
    (Array.isArray(state.unlockedThemes) && state.unlockedThemes.length > 1) ||
    (Array.isArray(state.unlockedBadges) && state.unlockedBadges.length > 1) ||
    (state.streak || 0) > 0 ||
    (state.coins || 50) !== 50
  );
}

export function isCloudProgressEmpty(cloudState) {
  if (!cloudState) return true;
  return (
    (cloudState.totalXp || 0) === 0 &&
    (cloudState.totalAttempted || 0) === 0 &&
    (!cloudState.quizHistory || cloudState.quizHistory.length === 0) &&
    (!cloudState.unlockedAchievements || cloudState.unlockedAchievements.length === 0) &&
    (cloudState.streak || 0) === 0
  );
}

/**
 * Safely merges local pre-auth progress into an existing cloud account
 * without duplicating XP, coins, quiz history entries, or achievements.
 */
export function mergeLocalAndCloudProgress(rawLocal, rawCloud) {
  const local = normalizeState(rawLocal);
  const cloud = normalizeState(rawCloud);

  const cloudRunIds = new Set((cloud.quizHistory || []).map((q) => q.id));
  const unseenLocalRuns = (local.quizHistory || []).filter((q) => q.id && !cloudRunIds.has(q.id));

  const addedXpFromRuns = unseenLocalRuns.reduce((sum, r) => sum + (r.xpEarned || 0), 0);
  const addedCoinsFromRuns = unseenLocalRuns.reduce((sum, r) => sum + (r.coinsEarned || 0), 0);
  const addedAttempted = unseenLocalRuns.reduce((sum, r) => sum + (r.answeredCount || 0), 0);
  const addedCorrect = unseenLocalRuns.reduce((sum, r) => sum + (r.correctCount || 0), 0);

  const mergedQuizHistory = [...unseenLocalRuns, ...(cloud.quizHistory || [])]
    .sort((a, b) => new Date(b.completedAt || 0) - new Date(a.completedAt || 0))
    .slice(0, 60);

  const mergedDailyDates = Array.from(
    new Set([...(cloud.dailyQuestHistory || []), ...(local.dailyQuestHistory || [])])
  ).sort();

  const mergedThemes = Array.from(
    new Set([...(cloud.unlockedThemes || ['cyber-hunt']), ...(local.unlockedThemes || [])])
  );

  const mergedBadges = Array.from(
    new Set([...(cloud.unlockedBadges || ['hunter-recruit']), ...(local.unlockedBadges || [])])
  );

  const mergedTopicStats = { ...(cloud.topicStats || {}) };
  for (const [topic, stats] of Object.entries(local.topicStats || {})) {
    const existing = mergedTopicStats[topic] || { attempted: 0, correct: 0 };
    mergedTopicStats[topic] = {
      attempted: Math.max(existing.attempted || 0, stats.attempted || 0),
      correct: Math.max(existing.correct || 0, stats.correct || 0)
    };
  }

  const latestQuestDate = [cloud.lastQuestDate, local.lastQuestDate]
    .filter(Boolean)
    .sort()
    .pop() || null;

  const candidate = {
    ...cloud,
    totalXp: (cloud.totalXp || 0) + addedXpFromRuns,
    coins: Math.max(cloud.coins || 50, 50) + addedCoinsFromRuns,
    streak: Math.max(cloud.streak || 0, local.streak || 0),
    bestStreak: Math.max(cloud.bestStreak || 0, local.bestStreak || 0),
    lastQuestDate: latestQuestDate,
    dailyQuestHistory: mergedDailyDates,
    totalAttempted: Math.max(cloud.totalAttempted || 0, (cloud.totalAttempted || 0) + addedAttempted),
    totalCorrect: Math.max(cloud.totalCorrect || 0, (cloud.totalCorrect || 0) + addedCorrect),
    topicStats: mergedTopicStats,
    quizHistory: mergedQuizHistory,
    unlockedThemes: mergedThemes,
    unlockedBadges: mergedBadges,
    unlockedAchievements: Array.from(
      new Set([...(cloud.unlockedAchievements || []), ...(local.unlockedAchievements || [])])
    ),
    updatedAt: new Date().toISOString()
  };

  // Evaluate if combined stats unlock any remaining achievements (without duplicating already-unlocked ones)
  const extraAchievements = evaluateNewAchievements(candidate);
  const finalMerged = {
    ...candidate,
    unlockedAchievements: Array.from(
      new Set([
        ...candidate.unlockedAchievements,
        ...extraAchievements.map((a) => a.id)
      ])
    )
  };

  return {
    mergedState: finalMerged,
    addedRunsCount: unseenLocalRuns.length,
    addedXp: addedXpFromRuns,
    addedCoins: addedCoinsFromRuns
  };
}
