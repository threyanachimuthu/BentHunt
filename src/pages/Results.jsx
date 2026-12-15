import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Trophy,
  Zap,
  Coins,
  Flame,
  RotateCcw,
  Home,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
  Award,
  HeartCrack
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { LivesDisplay } from '../components/LivesDisplay';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function Results() {
  const { lastQuizResult } = useGame();
  const navigate = useNavigate();
  const [showReview, setShowReview] = useState(true);

  if (!lastQuizResult) {
    return (
      <div className="card" style={{ maxWidth: 620, margin: '40px auto', textAlign: 'center', padding: 40 }}>
        <Trophy size={42} color="var(--accent-secondary-bright)" style={{ marginBottom: 14 }} />
        <h1 style={{ fontSize: '1.5rem', marginBottom: 8 }}>No Recent Quiz Results</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 22 }}>
          Launch a Daily Quest, Practice session, Survival run, or Boss Battle to see your detailed XP breakdown and answer explanations here.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
          <Link to="/quiz?mode=daily" className="btn btn-primary">
            Start Daily Quest
          </Link>
          <Link to="/" className="btn btn-secondary">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const {
    mode,
    modeLabel,
    topicLabel,
    correctCount,
    answeredCount,
    accuracy,
    baseXpEarned,
    streakBonusXp,
    completionXp,
    achievementXp,
    totalXpGained,
    totalCoinsGained,
    bestQuizStreak,
    livesRemaining,
    failedByLives,
    newlyUnlockedAchievements,
    streakIncremented,
    newStreak,
    previousLevel,
    newLevel,
    questionReviews
  } = lastQuizResult;

  const leveledUp = newLevel.level > previousLevel.level;

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* Summary Hero */}
      <section className="card card-hero" style={{ textAlign: 'center', padding: 32 }}>
        <div style={{ display: 'inline-flex', padding: 14, borderRadius: '50%', background: failedByLives ? 'rgba(239,68,68,0.16)' : 'var(--accent-gradient-soft)', border: '1px solid var(--border-glow)', marginBottom: 14 }}>
          {failedByLives ? (
            <HeartCrack size={36} color="#f87171" />
          ) : (
            <Trophy size={36} color="var(--coin-gold)" />
          )}
        </div>

        <div style={{ marginBottom: 8 }}>
          <span className="tag tag-purple">{modeLabel} · {topicLabel}</span>
        </div>

        <h1 className="page-title" style={{ fontSize: '2rem', marginBottom: 6 }}>
          {failedByLives
            ? 'Out of Lives!'
            : accuracy === 100
              ? 'Flawless Hunt!'
              : accuracy >= 70
                ? 'Quest Completed!'
                : 'Practice Logged!'}
        </h1>

        <p style={{ color: 'var(--text-secondary)', margin: '0 auto 22px', maxWidth: 520 }}>
          {failedByLives
            ? 'You lost all 3 lives, but you still keep the XP and coins earned from your correct answers.'
            : `You solved ${correctCount} out of ${answeredCount} questions correctly with ${accuracy}% accuracy.`}
        </p>

        {/* Key Metric Cards */}
        <div className="grid grid-4" style={{ textAlign: 'left' }}>
          <div className="card" style={{ padding: 16 }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 4 }}>Accuracy</div>
            <div className="font-display font-mono" style={{ fontSize: '1.55rem', fontWeight: 700, color: accuracy >= 70 ? '#4ade80' : '#fbbf24' }}>
              {accuracy}%
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
              {correctCount}/{answeredCount} correct
            </div>
          </div>

          <div className="card" style={{ padding: 16 }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 4 }}>XP Earned</div>
            <div className="font-display font-mono" style={{ fontSize: '1.55rem', fontWeight: 700, color: 'var(--accent-secondary-bright)' }}>
              +{totalXpGained}
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
              Base {baseXpEarned} · Streak +{streakBonusXp} · Bonus +{completionXp + achievementXp}
            </div>
          </div>

          <div className="card" style={{ padding: 16 }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 4 }}>Coins Earned</div>
            <div className="font-display font-mono" style={{ fontSize: '1.55rem', fontWeight: 700, color: 'var(--coin-gold)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Coins size={20} /> +{totalCoinsGained}
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
              Best in-quiz streak: {bestQuizStreak}
            </div>
          </div>

          <div className="card" style={{ padding: 16 }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 8 }}>Lives Remaining</div>
            <LivesDisplay lives={livesRemaining} maxLives={3} size={22} />
            <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: 8 }}>
              {streakIncremented ? `Daily Streak: ${newStreak} days!` : `Current Rank: ${newLevel.name}`}
            </div>
          </div>
        </div>

        {/* Celebrations: Level Up / Streak / Achievements */}
        {(leveledUp || streakIncremented || newlyUnlockedAchievements.length > 0) && (
          <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10, textAlign: 'left' }}>
            {leveledUp && (
              <div style={{ padding: '12px 16px', borderRadius: 'var(--radius-md)', background: 'rgba(139,92,246,0.2)', border: '1px solid var(--border-glow)', display: 'flex', alignItems: 'center', gap: 10 }}>
                <Zap size={20} color="var(--accent-secondary-bright)" />
                <span>
                  <strong>Level Up!</strong> You advanced from {previousLevel.name} to <strong>{newLevel.name}</strong>!
                </span>
              </div>
            )}

            {streakIncremented && (
              <div style={{ padding: '12px 16px', borderRadius: 'var(--radius-md)', background: 'rgba(251,146,60,0.16)', border: '1px solid rgba(251,146,60,0.35)', display: 'flex', alignItems: 'center', gap: 10 }}>
                <Flame size={20} color="var(--streak-fire)" />
                <span>
                  <strong>Daily Streak Increased!</strong> You are now on a {newStreak}-day Daily Quest streak.
                </span>
              </div>
            )}

            {newlyUnlockedAchievements.map((ach) => (
              <div key={ach.id} style={{ padding: '12px 16px', borderRadius: 'var(--radius-md)', background: 'rgba(34,197,94,0.14)', border: '1px solid rgba(34,197,94,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Award size={20} color="#4ade80" />
                  <span>
                    <strong>Achievement Unlocked: {ach.title}</strong> — {ach.description}
                  </span>
                </div>
                <span className="font-mono tag tag-easy">+{ach.xpBonus} XP · +{ach.coinBonus} Coins</span>
              </div>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-primary" onClick={() => navigate(`/quiz?mode=${mode}`)}>
            <RotateCcw size={16} />
            Play {modeLabel} Again
          </button>
          <Link to="/topics" className="btn btn-secondary">
            Pick Another Topic
          </Link>
          <Link to="/" className="btn btn-secondary">
            <Home size={16} />
            Dashboard
          </Link>
        </div>
      </section>

      {/* Answer Review */}
      <section className="card">
        <button
          type="button"
          onClick={() => setShowReview((prev) => !prev)}
          style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <h3 className="section-title">Question & Explanation Review ({questionReviews.length})</h3>
          {showReview ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>

        {showReview && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 18 }}>
            {questionReviews.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                style={{
                  padding: 16,
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-secondary)',
                  border: `1px solid ${item.isCorrect ? 'rgba(34,197,94,0.28)' : 'rgba(239,68,68,0.28)'}`
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, gap: 8, flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {item.isCorrect ? (
                      <CheckCircle2 size={18} color="#4ade80" />
                    ) : (
                      <XCircle size={18} color="#f87171" />
                    )}
                    <span style={{ fontWeight: 700, fontSize: '0.88rem' }}>Question {idx + 1}</span>
                    <span className="tag tag-cyan">{item.topic}</span>
                  </div>
                  <span className={`tag ${item.isCorrect ? 'tag-easy' : 'tag-hard'}`}>
                    {item.isCorrect ? 'Correct' : item.timedOut ? 'Timed Out' : 'Incorrect'}
                  </span>
                </div>

                <p style={{ margin: '0 0 10px', fontWeight: 500, whiteSpace: 'pre-line' }}>{item.question}</p>

                <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: 8 }}>
                  <span>
                    Your answer:{' '}
                    <strong style={{ color: item.isCorrect ? '#4ade80' : '#f87171' }}>
                      {item.selectedIndex >= 0
                        ? `${OPTION_LETTERS[item.selectedIndex]}. ${item.options[item.selectedIndex]}`
                        : 'No answer (Time expired)'}
                    </strong>
                  </span>
                  {!item.isCorrect && (
                    <span style={{ marginLeft: 14 }}>
                      Correct:{' '}
                      <strong style={{ color: '#4ade80' }}>
                        {OPTION_LETTERS[item.correctIndex]}. {item.options[item.correctIndex]}
                      </strong>
                    </span>
                  )}
                </div>

                <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  {item.explanation}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
