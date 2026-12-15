import { QUANT_QUESTIONS } from './quantQuestions.js';
import { LOGICAL_QUESTIONS } from './logicalQuestions.js';

export const ALL_QUESTIONS = [...QUANT_QUESTIONS, ...LOGICAL_QUESTIONS];

export function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Deterministic daily quest selection seeded by YYYY-MM-DD
 * Picks 5 balanced questions across Quant & Logical Reasoning.
 */
export function getDailyQuestQuestions(dateKey) {
  let seed = 0;
  for (let i = 0; i < dateKey.length; i += 1) {
    seed = (seed * 31 + dateKey.charCodeAt(i)) % 1000003;
  }

  const pool = [...ALL_QUESTIONS];
  // Deterministic Fisher-Yates shuffle
  let s = seed || 1;
  for (let i = pool.length - 1; i > 0; i -= 1) {
    s = (s * 48271) % 2147483647;
    const j = s % (i + 1);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  const quant = pool.filter((q) => q.category === 'Quantitative Aptitude').slice(0, 3);
  const logical = pool.filter((q) => q.category === 'Logical Reasoning').slice(0, 2);
  return [...quant, ...logical];
}

export function getPracticeQuestions({ topic = 'All', difficulty = 'All', count = 10 }) {
  let filtered = ALL_QUESTIONS;
  if (topic !== 'All') {
    filtered = filtered.filter((q) => q.topic === topic);
  }
  if (difficulty !== 'All') {
    filtered = filtered.filter((q) => q.difficulty === difficulty);
  }
  const shuffled = shuffleArray(filtered);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

export function getSurvivalQuestions() {
  const easy = shuffleArray(ALL_QUESTIONS.filter((q) => q.difficulty === 'Easy'));
  const medium = shuffleArray(ALL_QUESTIONS.filter((q) => q.difficulty === 'Medium'));
  const hard = shuffleArray(ALL_QUESTIONS.filter((q) => q.difficulty === 'Hard'));
  // Progressive difficulty wave: 4 Easy -> 6 Medium -> remaining Hard -> remaining Medium/Easy
  return [
    ...easy.slice(0, 4),
    ...medium.slice(0, 6),
    ...hard,
    ...medium.slice(6),
    ...easy.slice(4)
  ];
}

export function getBossBattleQuestions() {
  const hard = shuffleArray(ALL_QUESTIONS.filter((q) => q.difficulty === 'Hard'));
  const medium = shuffleArray(ALL_QUESTIONS.filter((q) => q.difficulty === 'Medium'));
  return [...hard.slice(0, 7), ...medium.slice(0, 3)];
}
