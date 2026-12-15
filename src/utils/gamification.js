import { ACHIEVEMENTS } from '../data/achievements.js';
import { getLocalDateKey, getYesterdayDateKey, getLastNDaysKeys } from './dateUtils.js';

export const MODE_CONFIG = {
  daily: {
    id: 'daily',
    label: 'Daily Quest',
    multiplier: 1.2,
    completionBonusXp: 50,
    completionBonusCoins: 30,
    secondsPerQuestion: 60
  },
  practice: {
    id: 'practice',
    label: 'Practice Mode',
    multiplier: 1.0,
    completionBonusXp: 25,
    completionBonusCoins: 15,
    secondsPerQuestion: 60
  },
  survival: {
    id: 'survival',
    label: 'Survival Mode',
    multiplier: 1.25,
    completionBonusXp: 0,
    completionBonusCoins: 10,
    secondsPerQuestion: 55
  },
  boss: {
    id: 'boss',
    label: 'Boss Battle',
    multiplier: 1.5,
    completionBonusXp: 100,
    completionBonusCoins: 75,
    secondsPerQuestion: 45
  }
};

export function calculateQuestionXp(baseXp, mode, currentQuizStreak) {
  const modeInfo = MODE_CONFIG[mode] || MODE_CONFIG.practice;
  const scaledBase = Math.round(baseXp * modeInfo.multiplier);
  const streakBonus = Math.min(25, Math.max(0, (currentQuizStreak - 1) * 5));
  return {
    base: scaledBase,
    streakBonus,
    total: scaledBase + streakBonus
  };
}

export function getEffectiveStreak(streak, lastQuestDate) {
  if (!lastQuestDate || !streak) return 0;
  const today = getLocalDateKey();
  const yesterday = getYesterdayDateKey();
  if (lastQuestDate === today || lastQuestDate === yesterday) {
    return streak;
  }
  return 0;
}

export function computeNextStreakState(prevStreak, prevBestStreak, lastQuestDate) {
  const today = getLocalDateKey();
  const yesterday = getYesterdayDateKey();

  if (lastQuestDate === today) {
    // Already completed today — do not increment multiple times on same day
    return {
      streak: prevStreak,
      bestStreak: Math.max(prevBestStreak || 0, prevStreak),
      streakIncremented: false
    };
  }

  const nextStreak = lastQuestDate === yesterday ? (prevStreak || 0) + 1 : 1;
  return {
    streak: nextStreak,
    bestStreak: Math.max(prevBestStreak || 0, nextStreak),
    streakIncremented: true
  };
}

export function evaluateNewAchievements(state) {
  const alreadyUnlocked = new Set(state.unlockedAchievements || []);
  const newlyUnlocked = [];

  for (const achievement of ACHIEVEMENTS) {
    if (!alreadyUnlocked.has(achievement.id) && achievement.isUnlocked(state)) {
      newlyUnlocked.push(achievement);
    }
  }

  return newlyUnlocked;
}

export function buildWeeklyActivityData(quizHistory = []) {
  const days = getLastNDaysKeys(7);
  const map = new Map(
    days.map((d) => [
      d.key,
      {
        day: d.label,
        date: d.shortDate,
        xp: 0,
        questions: 0,
        quizzes: 0
      }
    ])
  );

  for (const run of quizHistory) {
    const key = run.dateKey || getLocalDateKey(new Date(run.completedAt));
    if (map.has(key)) {
      const entry = map.get(key);
      entry.xp += run.xpEarned || 0;
      entry.questions += run.answeredCount ?? run.totalQuestions ?? 0;
      entry.quizzes += 1;
    }
  }

  return Array.from(map.values());
}

export function getWeeklyXpScore(quizHistory = []) {
  const days = new Set(getLastNDaysKeys(7).map((d) => d.key));
  return quizHistory.reduce((sum, run) => {
    const key = run.dateKey || getLocalDateKey(new Date(run.completedAt));
    return days.has(key) ? sum + (run.xpEarned || 0) : sum;
  }, 0);
}
