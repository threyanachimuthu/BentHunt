import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getLevelInfo } from '../data/levels';
import { getLocalDateKey } from '../utils/dateUtils';
import {
  computeNextStreakState,
  evaluateNewAchievements,
  getEffectiveStreak,
  MODE_CONFIG
} from '../utils/gamification';
import {
  clearUserCachedState,
  getInitialState,
  getMigrationMeta,
  loadLegacyLocalState,
  loadUserCachedState,
  markLegacyMigratedForUser,
  normalizeState,
  saveUserCachedState
} from '../utils/storage';
import {
  hasMeaningfulProgress,
  isCloudProgressEmpty,
  mergeLocalAndCloudProgress
} from '../utils/migration';
import {
  fetchUserCloudState,
  insertQuizRunsToCloud,
  resetUserCloudProgress,
  saveUserProgressToCloud
} from '../services/progressService';
import { useAuth } from './AuthContext';
import { MigrationModal } from '../components/MigrationModal';

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const { user, isAuthenticated } = useAuth();
  const [state, setState] = useState(() => getInitialState());
  const [lastQuizResult, setLastQuizResult] = useState(null);
  const [syncStatus, setSyncStatus] = useState('idle'); // 'idle' | 'loading' | 'syncing' | 'synced' | 'error'
  const [syncMessage, setSyncMessage] = useState('');
  const [pendingMigration, setPendingMigration] = useState(null);
  const [migrationBusy, setMigrationBusy] = useState(false);

  // Load user-specific cloud state whenever authenticated user changes
  useEffect(() => {
    if (!isAuthenticated || !user?.id) {
      setState(getInitialState());
      setLastQuizResult(null);
      setPendingMigration(null);
      setSyncStatus('idle');
      setSyncMessage('');
      return;
    }

    let cancelled = false;
    const userId = user.id;

    // Show user-isolated cache immediately while fetching latest from Supabase
    const cached = loadUserCachedState(userId);
    setState(cached);
    setSyncStatus('loading');

    (async () => {
      try {
        const cloudState = await fetchUserCloudState(user);
        if (cancelled || !cloudState) return;

        const legacy = loadLegacyLocalState();
        const meta = getMigrationMeta();
        const canCheckLegacy =
          legacy &&
          hasMeaningfulProgress(legacy) &&
          !meta.archivedLegacy &&
          !meta.migratedUserIds.includes(userId);

        if (canCheckLegacy) {
          if (isCloudProgressEmpty(cloudState)) {
            // Fresh cloud account: migrate existing local progress safely once
            const displayName =
              legacy.profile?.username && legacy.profile.username !== 'Hunter_01'
                ? legacy.profile.username
                : cloudState.profile.username;

            const migrated = normalizeState({
              ...legacy,
              profile: {
                ...cloudState.profile,
                ...legacy.profile,
                username: displayName,
                fullName: cloudState.profile.fullName
              },
              updatedAt: new Date().toISOString()
            });

            await saveUserProgressToCloud(user, migrated);
            await insertQuizRunsToCloud(userId, migrated.quizHistory);
            markLegacyMigratedForUser(userId, true);

            if (cancelled) return;
            setState(migrated);
            saveUserCachedState(userId, migrated);
            setSyncStatus('synced');
            setSyncMessage('Existing local progress migrated to your cloud account.');
            return;
          }

          // Both cloud and local have progress: ask user before touching cloud
          setState(cloudState);
          saveUserCachedState(userId, cloudState);
          setPendingMigration({ localState: legacy, cloudState });
          setSyncStatus('synced');
          return;
        }

        setState(cloudState);
        saveUserCachedState(userId, cloudState);
        setSyncStatus('synced');
      } catch (err) {
        if (cancelled) return;
        setSyncStatus('error');
        setSyncMessage(err?.message || 'Unable to sync with Supabase cloud.');
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, user]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.equippedTheme || 'cyber-hunt');
  }, [state.equippedTheme]);

  useEffect(() => {
    document.body.classList.toggle('reduce-motion', Boolean(state.preferences.reduceMotion));
  }, [state.preferences.reduceMotion]);

  const persistState = async (nextState, newRuns = []) => {
    if (!user?.id) return;
    saveUserCachedState(user.id, nextState);
    setSyncStatus('syncing');
    try {
      await saveUserProgressToCloud(user, nextState);
      if (newRuns.length > 0) {
        await insertQuizRunsToCloud(user.id, newRuns);
      }
      setSyncStatus('synced');
      setSyncMessage('');
    } catch (err) {
      setSyncStatus('error');
      setSyncMessage(err?.message || 'Cloud sync failed; saved to local user cache.');
    }
  };

  // Migration conflict handlers
  const handleMigrationMerge = async () => {
    if (!pendingMigration || !user?.id) return;
    setMigrationBusy(true);
    try {
      const { mergedState } = mergeLocalAndCloudProgress(
        pendingMigration.localState,
        pendingMigration.cloudState
      );
      await saveUserProgressToCloud(user, mergedState);
      await insertQuizRunsToCloud(user.id, mergedState.quizHistory);
      markLegacyMigratedForUser(user.id, true);
      setState(mergedState);
      saveUserCachedState(user.id, mergedState);
      setPendingMigration(null);
      setSyncStatus('synced');
      setSyncMessage('Local and cloud progress merged safely.');
    } catch (err) {
      setSyncStatus('error');
      setSyncMessage(err?.message || 'Migration merge failed.');
    } finally {
      setMigrationBusy(false);
    }
  };

  const handleMigrationKeepCloud = () => {
    if (!pendingMigration || !user?.id) return;
    markLegacyMigratedForUser(user.id, true);
    setPendingMigration(null);
    setSyncMessage('Kept existing cloud progress.');
  };

  const handleMigrationUseLocal = async () => {
    if (!pendingMigration || !user?.id) return;
    setMigrationBusy(true);
    try {
      const local = normalizeState({
        ...pendingMigration.localState,
        profile: {
          ...pendingMigration.cloudState.profile,
          ...pendingMigration.localState.profile,
          fullName: pendingMigration.cloudState.profile.fullName
        },
        updatedAt: new Date().toISOString()
      });
      await resetUserCloudProgress(user);
      await saveUserProgressToCloud(user, local);
      await insertQuizRunsToCloud(user.id, local.quizHistory);
      markLegacyMigratedForUser(user.id, true);
      setState(local);
      saveUserCachedState(user.id, local);
      setPendingMigration(null);
      setSyncStatus('synced');
      setSyncMessage('Cloud account updated with local progress.');
    } catch (err) {
      setSyncStatus('error');
      setSyncMessage(err?.message || 'Could not replace cloud progress.');
    } finally {
      setMigrationBusy(false);
    }
  };

  const effectiveStreak = useMemo(
    () => getEffectiveStreak(state.streak, state.lastQuestDate),
    [state.streak, state.lastQuestDate]
  );

  const levelInfo = useMemo(() => getLevelInfo(state.totalXp), [state.totalXp]);
  const todayKey = getLocalDateKey();
  const isDailyQuestCompletedToday = state.lastQuestDate === todayKey;

  const recordQuizCompletion = (runSummary) => {
    const {
      mode,
      topicLabel,
      correctCount,
      answeredCount,
      totalQuestions,
      baseXpEarned,
      streakBonusXp,
      bestQuizStreak,
      livesRemaining,
      failedByLives,
      questionReviews
    } = runSummary;

    const modeCfg = MODE_CONFIG[mode] || MODE_CONFIG.practice;
    const isDaily = mode === 'daily';
    const completedRun = !failedByLives;

    const prev = state;
    const today = getLocalDateKey();
    const alreadyDidDailyToday = prev.lastQuestDate === today;

    const completionXp = completedRun
      ? isDaily && alreadyDidDailyToday
        ? 15
        : modeCfg.completionBonusXp
      : 0;

    const completionCoins = completedRun
      ? isDaily && alreadyDidDailyToday
        ? 10
        : modeCfg.completionBonusCoins
      : 0;

    const coinsFromAnswers = correctCount * 5;
    const runBasePlusBonus = baseXpEarned + streakBonusXp + completionXp;
    const runCoinsBase = coinsFromAnswers + completionCoins;

    const nextTopicStats = { ...(prev.topicStats || {}) };
    for (const item of questionReviews) {
      if (!item.answered) continue;
      const currentTopic = nextTopicStats[item.topic] || { attempted: 0, correct: 0 };
      nextTopicStats[item.topic] = {
        attempted: currentTopic.attempted + 1,
        correct: currentTopic.correct + (item.isCorrect ? 1 : 0)
      };
    }

    let nextStreak = getEffectiveStreak(prev.streak, prev.lastQuestDate);
    let nextBestStreak = prev.bestStreak || 0;
    let nextLastQuestDate = prev.lastQuestDate;
    const nextDailyHistory = [...(prev.dailyQuestHistory || [])];
    let streakIncremented = false;

    if (isDaily && completedRun) {
      const streakUpdate = computeNextStreakState(
        prev.streak,
        prev.bestStreak,
        prev.lastQuestDate
      );
      nextStreak = streakUpdate.streak;
      nextBestStreak = streakUpdate.bestStreak;
      streakIncremented = streakUpdate.streakIncremented;
      nextLastQuestDate = today;
      if (!nextDailyHistory.includes(today)) {
        nextDailyHistory.push(today);
      }
    }

    const historyEntry = {
      id: `quiz-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      mode,
      modeLabel: modeCfg.label,
      topicLabel: topicLabel || 'Mixed Topics',
      correctCount,
      answeredCount,
      totalQuestions,
      accuracy: answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0,
      xpEarned: runBasePlusBonus,
      coinsEarned: runCoinsBase,
      bestQuizStreak,
      livesRemaining,
      failedByLives,
      completedAt: new Date().toISOString(),
      dateKey: today
    };

    const candidateState = {
      ...prev,
      totalXp: prev.totalXp + runBasePlusBonus,
      coins: prev.coins + runCoinsBase,
      streak: nextStreak,
      bestStreak: nextBestStreak,
      lastQuestDate: nextLastQuestDate,
      dailyQuestHistory: nextDailyHistory,
      totalAttempted: prev.totalAttempted + answeredCount,
      totalCorrect: prev.totalCorrect + correctCount,
      topicStats: nextTopicStats,
      quizHistory: [historyEntry, ...prev.quizHistory].slice(0, 60),
      updatedAt: new Date().toISOString()
    };

    const newlyUnlocked = evaluateNewAchievements(candidateState);
    const achievementXp = newlyUnlocked.reduce((s, a) => s + a.xpBonus, 0);
    const achievementCoins = newlyUnlocked.reduce((s, a) => s + a.coinBonus, 0);

    const finalState = {
      ...candidateState,
      totalXp: candidateState.totalXp + achievementXp,
      coins: candidateState.coins + achievementCoins,
      unlockedAchievements: [
        ...(prev.unlockedAchievements || []),
        ...newlyUnlocked.map((a) => a.id)
      ]
    };

    const resultSnapshot = {
      ...historyEntry,
      baseXpEarned,
      streakBonusXp,
      completionXp,
      achievementXp,
      totalXpGained: runBasePlusBonus + achievementXp,
      totalCoinsGained: runCoinsBase + achievementCoins,
      newlyUnlockedAchievements: newlyUnlocked,
      streakIncremented,
      newStreak: nextStreak,
      previousLevel: getLevelInfo(prev.totalXp).current,
      newLevel: getLevelInfo(finalState.totalXp).current,
      questionReviews
    };

    setState(finalState);
    setLastQuizResult(resultSnapshot);
    persistState(finalState, [historyEntry]);
    return resultSnapshot;
  };

  const unlockTheme = (themeId, cost) => {
    if (state.unlockedThemes.includes(themeId)) {
      const next = { ...state, equippedTheme: themeId, updatedAt: new Date().toISOString() };
      setState(next);
      persistState(next);
      return { ok: true, equipped: true };
    }
    if (state.coins < cost) {
      return { ok: false, reason: 'Not enough coins' };
    }
    const next = {
      ...state,
      coins: state.coins - cost,
      unlockedThemes: [...state.unlockedThemes, themeId],
      equippedTheme: themeId,
      updatedAt: new Date().toISOString()
    };
    setState(next);
    persistState(next);
    return { ok: true, equipped: true };
  };

  const equipTheme = (themeId) => {
    if (!state.unlockedThemes.includes(themeId)) return;
    const next = { ...state, equippedTheme: themeId, updatedAt: new Date().toISOString() };
    setState(next);
    persistState(next);
  };

  const unlockBadge = (badgeId, cost) => {
    if (state.unlockedBadges.includes(badgeId)) {
      const next = { ...state, equippedBadge: badgeId, updatedAt: new Date().toISOString() };
      setState(next);
      persistState(next);
      return { ok: true };
    }
    if (state.coins < cost) {
      return { ok: false, reason: 'Not enough coins' };
    }
    const next = {
      ...state,
      coins: state.coins - cost,
      unlockedBadges: [...state.unlockedBadges, badgeId],
      equippedBadge: badgeId,
      updatedAt: new Date().toISOString()
    };
    setState(next);
    persistState(next);
    return { ok: true };
  };

  const equipBadge = (badgeId) => {
    if (!state.unlockedBadges.includes(badgeId)) return;
    const next = { ...state, equippedBadge: badgeId, updatedAt: new Date().toISOString() };
    setState(next);
    persistState(next);
  };

  const updateProfile = (updates) => {
    const next = {
      ...state,
      profile: {
        ...state.profile,
        ...updates
      },
      updatedAt: new Date().toISOString()
    };
    setState(next);
    persistState(next);
  };

  const updatePreferences = (updates) => {
    const next = {
      ...state,
      preferences: {
        ...state.preferences,
        ...updates
      },
      updatedAt: new Date().toISOString()
    };
    setState(next);
    persistState(next);
  };

  const resetProgress = async () => {
    if (user?.id) {
      clearUserCachedState(user.id);
    }
    const fresh = getInitialState();
    const displayName =
      state.profile?.username ||
      user?.user_metadata?.full_name ||
      user?.email?.split('@')[0] ||
      'Hunter_01';
    fresh.profile.username = displayName;
    fresh.profile.fullName = state.profile?.fullName || displayName;

    setState(fresh);
    setLastQuizResult(null);

    if (user?.id) {
      setSyncStatus('syncing');
      try {
        await resetUserCloudProgress(user);
        saveUserCachedState(user.id, fresh);
        setSyncStatus('synced');
      } catch (err) {
        setSyncStatus('error');
        setSyncMessage(err?.message || 'Failed to reset cloud progress.');
      }
    }
  };

  const value = {
    state,
    effectiveStreak,
    levelInfo,
    isDailyQuestCompletedToday,
    lastQuizResult,
    syncStatus,
    syncMessage,
    setSyncMessage,
    setLastQuizResult,
    recordQuizCompletion,
    unlockTheme,
    equipTheme,
    unlockBadge,
    equipBadge,
    updateProfile,
    updatePreferences,
    resetProgress
  };

  return (
    <GameContext.Provider value={value}>
      {children}
      <MigrationModal
        open={Boolean(pendingMigration)}
        localState={pendingMigration?.localState}
        cloudState={pendingMigration?.cloudState}
        busy={migrationBusy}
        onMerge={handleMigrationMerge}
        onKeepCloud={handleMigrationKeepCloud}
        onUseLocal={handleMigrationUseLocal}
      />
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) {
    throw new Error('useGame must be used inside a GameProvider');
  }
  return ctx;
}
