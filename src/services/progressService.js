import { supabase } from '../lib/supabaseClient.js';
import { getLevelInfo } from '../data/levels.js';
import { getInitialState, normalizeState } from '../utils/storage.js';

function mapDbQuizRowToClient(row) {
  return {
    id: row.client_run_id,
    mode: row.mode,
    modeLabel: row.mode_label,
    topicLabel: row.topic_label,
    correctCount: row.correct_count,
    answeredCount: row.answered_count,
    totalQuestions: row.total_questions,
    accuracy: row.accuracy,
    xpEarned: row.xp_earned,
    coinsEarned: row.coins_earned,
    bestQuizStreak: row.best_quiz_streak,
    livesRemaining: row.lives_remaining,
    failedByLives: row.failed_by_lives,
    completedAt: row.completed_at,
    dateKey: row.date_key
  };
}

function mapClientQuizRunToDb(userId, run) {
  return {
    user_id: userId,
    client_run_id: run.id,
    mode: run.mode,
    mode_label: run.modeLabel || run.mode,
    topic_label: run.topicLabel || 'Mixed Topics',
    correct_count: run.correctCount || 0,
    answered_count: run.answeredCount || 0,
    total_questions: run.totalQuestions || 0,
    accuracy: run.accuracy || 0,
    xp_earned: run.xpEarned || 0,
    coins_earned: run.coinsEarned || 0,
    best_quiz_streak: run.bestQuizStreak || 0,
    lives_remaining: run.livesRemaining ?? 3,
    failed_by_lives: Boolean(run.failedByLives),
    completed_at: run.completedAt || new Date().toISOString(),
    date_key: run.dateKey || new Date().toISOString().slice(0, 10)
  };
}

export async function fetchUserCloudState(user) {
  if (!supabase || !user?.id) return null;

  const userId = user.id;
  const fallbackName =
    user.user_metadata?.full_name ||
    user.email?.split('@')[0] ||
    'Hunter_01';

  const [profileRes, progressRes, historyRes] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', userId).maybeSingle(),
    supabase.from('user_progress').select('*').eq('user_id', userId).maybeSingle(),
    supabase
      .from('quiz_history')
      .select('*')
      .eq('user_id', userId)
      .order('completed_at', { ascending: false })
      .limit(60)
  ]);

  if (profileRes.error) throw profileRes.error;
  if (progressRes.error) throw progressRes.error;
  if (historyRes.error) throw historyRes.error;

  const defaults = getInitialState();

  // Bootstrap missing rows if user registered before trigger or email verify
  if (!profileRes.data) {
    await supabase.from('profiles').upsert(
      {
        id: userId,
        full_name: fallbackName,
        display_name: fallbackName,
        email: user.email || null
      },
      { onConflict: 'id' }
    );
  }

  if (!progressRes.data) {
    await supabase.from('user_progress').upsert(
      { user_id: userId },
      { onConflict: 'user_id' }
    );
  }

  const prof = profileRes.data;
  const prog = progressRes.data;
  const runs = Array.isArray(historyRes.data) ? historyRes.data.map(mapDbQuizRowToClient) : [];

  return normalizeState({
    totalXp: prog?.total_xp ?? defaults.totalXp,
    coins: prog?.coins ?? defaults.coins,
    streak: prog?.streak ?? defaults.streak,
    bestStreak: prog?.best_streak ?? defaults.bestStreak,
    lastQuestDate: prog?.last_quest_date ?? null,
    dailyQuestHistory: prog?.daily_quest_history ?? [],
    totalAttempted: prog?.total_attempted ?? 0,
    totalCorrect: prog?.total_correct ?? 0,
    topicStats: prog?.topic_stats ?? {},
    unlockedAchievements: prog?.unlocked_achievements ?? [],
    unlockedThemes: prog?.unlocked_themes ?? defaults.unlockedThemes,
    equippedTheme: prog?.equipped_theme ?? defaults.equippedTheme,
    unlockedBadges: prog?.unlocked_badges ?? defaults.unlockedBadges,
    equippedBadge: prog?.equipped_badge ?? defaults.equippedBadge,
    preferences: prog?.preferences ?? defaults.preferences,
    quizHistory: runs,
    profile: {
      username: prof?.display_name || fallbackName,
      fullName: prof?.full_name || fallbackName,
      avatarId: prof?.avatar_id || defaults.profile.avatarId,
      targetExam: prof?.target_exam || defaults.profile.targetExam,
      dailyGoalQuestions: prof?.daily_goal_questions || defaults.profile.dailyGoalQuestions
    },
    updatedAt: prog?.updated_at || prof?.updated_at || null
  });
}

export async function saveUserProgressToCloud(user, state) {
  if (!supabase || !user?.id) return;
  const userId = user.id;
  const level = getLevelInfo(state.totalXp || 0).current;
  const nowIso = new Date().toISOString();

  const { error: progError } = await supabase.from('user_progress').upsert(
    {
      user_id: userId,
      total_xp: state.totalXp || 0,
      current_level: level.level,
      level_name: level.name,
      coins: state.coins ?? 50,
      streak: state.streak || 0,
      best_streak: state.bestStreak || 0,
      last_quest_date: state.lastQuestDate || null,
      daily_quest_history: state.dailyQuestHistory || [],
      total_attempted: state.totalAttempted || 0,
      total_correct: state.totalCorrect || 0,
      topic_stats: state.topicStats || {},
      unlocked_achievements: state.unlockedAchievements || [],
      unlocked_themes: state.unlockedThemes || ['cyber-hunt'],
      equipped_theme: state.equippedTheme || 'cyber-hunt',
      unlocked_badges: state.unlockedBadges || ['hunter-recruit'],
      equipped_badge: state.equippedBadge || 'hunter-recruit',
      preferences: state.preferences,
      updated_at: nowIso
    },
    { onConflict: 'user_id' }
  );

  if (progError) throw progError;

  const { error: profError } = await supabase.from('profiles').upsert(
    {
      id: userId,
      full_name: state.profile?.fullName || state.profile?.username || 'Hunter',
      display_name: state.profile?.username || 'Hunter_01',
      email: user.email || null,
      avatar_id: state.profile?.avatarId || 'cyber-fox',
      target_exam: state.profile?.targetExam || 'Campus Placement Drive',
      daily_goal_questions: state.profile?.dailyGoalQuestions || 10,
      updated_at: nowIso
    },
    { onConflict: 'id' }
  );

  if (profError) throw profError;
}

export async function insertQuizRunsToCloud(userId, runs) {
  if (!supabase || !userId || !Array.isArray(runs) || runs.length === 0) return;

  const rows = runs.map((r) => mapClientQuizRunToDb(userId, r));
  const { error } = await supabase
    .from('quiz_history')
    .upsert(rows, { onConflict: 'user_id,client_run_id', ignoreDuplicates: true });

  if (error) throw error;
}

export async function resetUserCloudProgress(user) {
  if (!supabase || !user?.id) return;
  const userId = user.id;

  const { error: delErr } = await supabase
    .from('quiz_history')
    .delete()
    .eq('user_id', userId);
  if (delErr) throw delErr;

  const fresh = getInitialState();
  const displayName = user.user_metadata?.full_name || user.email?.split('@')[0] || 'Hunter_01';
  fresh.profile.username = displayName;
  fresh.profile.fullName = displayName;

  await saveUserProgressToCloud(user, fresh);
}
