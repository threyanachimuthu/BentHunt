export const ACHIEVEMENTS = [
  {
    id: 'first-quest',
    title: 'First Quest',
    description: 'Complete your very first Daily Quest.',
    icon: 'Compass',
    xpBonus: 40,
    coinBonus: 25,
    rarity: 'Common',
    getProgress: (state) => ({
      current: Math.min(1, state.dailyQuestHistory.length),
      target: 1
    }),
    isUnlocked: (state) => state.dailyQuestHistory.length >= 1
  },
  {
    id: 'perfect-score',
    title: 'Perfect Score',
    description: 'Finish any quiz of 5+ questions with 100% accuracy.',
    icon: 'Target',
    xpBonus: 75,
    coinBonus: 50,
    rarity: 'Rare',
    getProgress: (state) => {
      const hasPerfect = state.quizHistory.some(
        (q) => q.totalQuestions >= 5 && q.correctCount === q.totalQuestions
      );
      return { current: hasPerfect ? 1 : 0, target: 1 };
    },
    isUnlocked: (state) =>
      state.quizHistory.some(
        (q) => q.totalQuestions >= 5 && q.correctCount === q.totalQuestions
      )
  },
  {
    id: 'streak-3',
    title: '3-Day Streak',
    description: 'Complete Daily Quests on 3 consecutive calendar days.',
    icon: 'Flame',
    xpBonus: 80,
    coinBonus: 45,
    rarity: 'Uncommon',
    getProgress: (state) => ({
      current: Math.min(3, Math.max(state.streak, state.bestStreak)),
      target: 3
    }),
    isUnlocked: (state) => Math.max(state.streak, state.bestStreak) >= 3
  },
  {
    id: 'streak-7',
    title: '7-Day Streak',
    description: 'Maintain an unbroken 7-day Daily Quest streak.',
    icon: 'Zap',
    xpBonus: 180,
    coinBonus: 120,
    rarity: 'Epic',
    getProgress: (state) => ({
      current: Math.min(7, Math.max(state.streak, state.bestStreak)),
      target: 7
    }),
    isUnlocked: (state) => Math.max(state.streak, state.bestStreak) >= 7
  },
  {
    id: 'solved-100',
    title: '100 Questions Solved',
    description: 'Answer 100 aptitude questions correctly across all modes.',
    icon: 'CheckCircle2',
    xpBonus: 200,
    coinBonus: 150,
    rarity: 'Epic',
    getProgress: (state) => ({
      current: Math.min(100, state.totalCorrect || 0),
      target: 100
    }),
    isUnlocked: (state) => (state.totalCorrect || 0) >= 100
  },
  {
    id: 'xp-hunter',
    title: 'XP Hunter',
    description: 'Accumulate at least 1,000 Total XP.',
    icon: 'Sparkles',
    xpBonus: 120,
    coinBonus: 80,
    rarity: 'Rare',
    getProgress: (state) => ({
      current: Math.min(1000, state.totalXp || 0),
      target: 1000
    }),
    isUnlocked: (state) => (state.totalXp || 0) >= 1000
  },
  {
    id: 'boss-slayer',
    title: 'Boss Slayer',
    description: 'Achieve a 10/10 perfect run in Boss Battle mode.',
    icon: 'Crown',
    xpBonus: 250,
    coinBonus: 200,
    rarity: 'Legendary',
    getProgress: (state) => {
      const won = state.quizHistory.some(
        (q) => q.mode === 'boss' && q.totalQuestions >= 10 && q.correctCount === q.totalQuestions
      );
      return { current: won ? 1 : 0, target: 1 };
    },
    isUnlocked: (state) =>
      state.quizHistory.some(
        (q) => q.mode === 'boss' && q.totalQuestions >= 10 && q.correctCount === q.totalQuestions
      )
  },
  {
    id: 'survivor-10',
    title: 'Endless Grit',
    description: 'Answer 10+ questions correctly in a single Survival run.',
    icon: 'Shield',
    xpBonus: 130,
    coinBonus: 90,
    rarity: 'Rare',
    getProgress: (state) => {
      const best = state.quizHistory
        .filter((q) => q.mode === 'survival')
        .reduce((max, q) => Math.max(max, q.correctCount), 0);
      return { current: Math.min(10, best), target: 10 };
    },
    isUnlocked: (state) =>
      state.quizHistory.some((q) => q.mode === 'survival' && q.correctCount >= 10)
  },
  {
    id: 'sharp-shooter',
    title: 'Sharp Shooter',
    description: 'Hit a 5-answer streak inside a single quiz.',
    icon: 'Crosshair',
    xpBonus: 70,
    coinBonus: 40,
    rarity: 'Uncommon',
    getProgress: (state) => {
      const best = state.quizHistory.reduce(
        (max, q) => Math.max(max, q.bestQuizStreak || 0),
        0
      );
      return { current: Math.min(5, best), target: 5 };
    },
    isUnlocked: (state) =>
      state.quizHistory.some((q) => (q.bestQuizStreak || 0) >= 5)
  },
  {
    id: 'topic-explorer',
    title: 'All-Rounder',
    description: 'Practice questions across at least 6 different aptitude topics.',
    icon: 'Layers',
    xpBonus: 110,
    coinBonus: 75,
    rarity: 'Rare',
    getProgress: (state) => {
      const count = Object.keys(state.topicStats || {}).filter(
        (k) => (state.topicStats[k]?.attempted || 0) > 0
      ).length;
      return { current: Math.min(6, count), target: 6 };
    },
    isUnlocked: (state) =>
      Object.keys(state.topicStats || {}).filter(
        (k) => (state.topicStats[k]?.attempted || 0) > 0
      ).length >= 6
  }
];
