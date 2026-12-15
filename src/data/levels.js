export const LEVELS = [
  {
    level: 1,
    name: 'Rookie',
    minXp: 0,
    color: '#94a3b8',
    perk: 'Starting your placement hunt'
  },
  {
    level: 2,
    name: 'Quick Thinker',
    minXp: 250,
    color: '#22d3ee',
    perk: 'Speed & core fundamentals unlocked'
  },
  {
    level: 3,
    name: 'Brain Hunter',
    minXp: 700,
    color: '#8b5cf6',
    perk: 'Consistent tactical problem solving'
  },
  {
    level: 4,
    name: 'Problem Solver',
    minXp: 1500,
    color: '#a855f7',
    perk: 'High accuracy under timed pressure'
  },
  {
    level: 5,
    name: 'Aptitude Master',
    minXp: 3000,
    color: '#f59e0b',
    perk: 'Commanding Quant & Logical mastery'
  },
  {
    level: 6,
    name: 'Placement Beast',
    minXp: 5500,
    color: '#ec4899',
    perk: 'Elite readiness for top recruiters'
  }
];

export function getLevelInfo(totalXp = 0) {
  let current = LEVELS[0];
  let next = LEVELS[1] || null;

  for (let i = 0; i < LEVELS.length; i += 1) {
    if (totalXp >= LEVELS[i].minXp) {
      current = LEVELS[i];
      next = LEVELS[i + 1] || null;
    }
  }

  const xpIntoLevel = totalXp - current.minXp;
  const xpForNext = next ? next.minXp - current.minXp : 0;
  const progressPercent = next
    ? Math.min(100, Math.round((xpIntoLevel / xpForNext) * 100))
    : 100;

  return {
    current,
    next,
    xpIntoLevel,
    xpForNext,
    xpRemaining: next ? Math.max(0, next.minXp - totalXp) : 0,
    progressPercent
  };
}
