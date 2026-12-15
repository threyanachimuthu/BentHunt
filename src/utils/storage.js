export const STORAGE_KEY = 'benthunt_state_v1';
export const USER_CACHE_PREFIX = 'benthunt_user_state_v1_';
export const MIGRATION_META_KEY = 'benthunt_migration_meta_v1';

export function getInitialState() {
  return {
    totalXp: 0,
    coins: 50,
    streak: 0,
    bestStreak: 0,
    lastQuestDate: null,
    dailyQuestHistory: [],
    totalAttempted: 0,
    totalCorrect: 0,
    quizHistory: [],
    topicStats: {},
    unlockedAchievements: [],
    unlockedThemes: ['cyber-hunt'],
    equippedTheme: 'cyber-hunt',
    unlockedBadges: ['hunter-recruit'],
    equippedBadge: 'hunter-recruit',
    profile: {
      username: 'Hunter_01',
      fullName: 'Hunter',
      avatarId: 'cyber-fox',
      targetExam: 'Campus Placement Drive',
      dailyGoalQuestions: 10
    },
    preferences: {
      soundEffects: true,
      timerEnabled: true,
      showDifficultyBadge: true,
      reduceMotion: false
    },
    updatedAt: null
  };
}

export function normalizeState(rawState) {
  const defaults = getInitialState();
  if (!rawState || typeof rawState !== 'object') return defaults;
  return {
    ...defaults,
    ...rawState,
    profile: {
      ...defaults.profile,
      ...(rawState.profile || {})
    },
    preferences: {
      ...defaults.preferences,
      ...(rawState.preferences || {})
    },
    topicStats: rawState.topicStats && typeof rawState.topicStats === 'object' ? rawState.topicStats : {},
    quizHistory: Array.isArray(rawState.quizHistory) ? rawState.quizHistory : [],
    dailyQuestHistory: Array.isArray(rawState.dailyQuestHistory) ? rawState.dailyQuestHistory : [],
    unlockedAchievements: Array.isArray(rawState.unlockedAchievements)
      ? rawState.unlockedAchievements
      : [],
    unlockedThemes:
      Array.isArray(rawState.unlockedThemes) && rawState.unlockedThemes.length
        ? rawState.unlockedThemes
        : defaults.unlockedThemes,
    unlockedBadges:
      Array.isArray(rawState.unlockedBadges) && rawState.unlockedBadges.length
        ? rawState.unlockedBadges
        : defaults.unlockedBadges
  };
}

export function loadLegacyLocalState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return normalizeState(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function loadUserCachedState(userId) {
  if (!userId) return getInitialState();
  try {
    const raw = localStorage.getItem(`${USER_CACHE_PREFIX}${userId}`);
    if (!raw) return getInitialState();
    return normalizeState(JSON.parse(raw));
  } catch {
    return getInitialState();
  }
}

export function saveUserCachedState(userId, state) {
  if (!userId) return;
  try {
    localStorage.setItem(`${USER_CACHE_PREFIX}${userId}`, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearUserCachedState(userId) {
  if (!userId) return;
  try {
    localStorage.removeItem(`${USER_CACHE_PREFIX}${userId}`);
  } catch {
    // Ignore
  }
}

export function getMigrationMeta() {
  try {
    const raw = localStorage.getItem(MIGRATION_META_KEY);
    if (!raw) return { migratedUserIds: [], archivedLegacy: false };
    const parsed = JSON.parse(raw);
    return {
      migratedUserIds: Array.isArray(parsed.migratedUserIds) ? parsed.migratedUserIds : [],
      archivedLegacy: Boolean(parsed.archivedLegacy)
    };
  } catch {
    return { migratedUserIds: [], archivedLegacy: false };
  }
}

export function markLegacyMigratedForUser(userId, archiveLegacy = true) {
  try {
    const meta = getMigrationMeta();
    const nextIds = meta.migratedUserIds.includes(userId)
      ? meta.migratedUserIds
      : [...meta.migratedUserIds, userId];
    localStorage.setItem(
      MIGRATION_META_KEY,
      JSON.stringify({
        migratedUserIds: nextIds,
        archivedLegacy: meta.archivedLegacy || archiveLegacy,
        lastMigratedAt: new Date().toISOString()
      })
    );
  } catch {
    // Ignore
  }
}
