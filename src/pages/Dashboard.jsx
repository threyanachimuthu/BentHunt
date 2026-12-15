import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Flame,
  Zap,
  Coins,
  Play,
  ArrowRight,
  Target,
  Swords,
  Shield,
  Crown,
  CheckCircle2,
  Clock,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { useGame } from '../context/GameContext';
import { TOPICS } from '../data/topics';
import { ACHIEVEMENTS } from '../data/achievements';
import { buildWeeklyActivityData } from '../utils/gamification';
import { formatRelativeDate } from '../utils/dateUtils';
import { BenthuntLogo } from '../components/Logo';
import { LivesDisplay } from '../components/LivesDisplay';
import { DynamicIcon } from '../components/DynamicIcon';

export default function Dashboard() {
  const { state, effectiveStreak, levelInfo, isDailyQuestCompletedToday } = useGame();
  const navigate = useNavigate();

  const weeklyData = useMemo(
    () => buildWeeklyActivityData(state.quizHistory),
    [state.quizHistory]
  );

  const accuracy =
    state.totalAttempted > 0
      ? Math.round((state.totalCorrect / state.totalAttempted) * 100)
      : 0;

  const featuredTopics = useMemo(() => {
    return TOPICS.slice(0, 6);
  }, []);

  const showcaseAchievements = useMemo(() => {
    const unlockedSet = new Set(state.unlockedAchievements);
    const unlocked = ACHIEVEMENTS.filter((a) => unlockedSet.has(a.id));
    const locked = ACHIEVEMENTS.filter((a) => !unlockedSet.has(a.id));
    return [...unlocked.slice(0, 3), ...locked.slice(0, 4 - Math.min(3, unlocked.length))];
  }, [state.unlockedAchievements]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Hero Welcome Banner */}
      <section className="card card-hero" style={{ padding: 26 }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20
          }}
        >
          <div style={{ flex: '1 1 360px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <BenthuntLogo size={40} />
              <div>
                <span className="tag tag-cyan">Train Your Aptitude. Hunt Your Score.</span>
              </div>
            </div>
            <h1 className="page-title" style={{ marginBottom: 6 }}>
              Welcome back, {state.profile.username}
            </h1>
            <p style={{ color: 'var(--text-secondary)', margin: 0, maxWidth: 620 }}>
              Target: <strong style={{ color: 'var(--text-primary)' }}>{state.profile.targetExam}</strong>.{' '}
              {isDailyQuestCompletedToday
                ? 'Daily Quest cleared today! Keep sharpening your edge in Practice, Survival, or Boss Battle.'
                : 'Your Daily Quest is ready. Clear 5 questions to extend your streak and claim bonus XP.'}
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <button
              type="button"
              className="btn btn-primary pulse-glow"
              onClick={() => navigate('/quiz?mode=practice')}
            >
              <Play size={18} />
              Continue Practicing
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/topics')}
            >
              Explore 18 Topics
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

        {/* Level & XP Progress */}
        <div
          style={{
            marginTop: 22,
            padding: 16,
            borderRadius: 'var(--radius-md)',
            background: 'rgba(6, 9, 19, 0.55)',
            border: '1px solid var(--border-subtle)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, flexWrap: 'wrap', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span
                className="glass-badge"
                style={{
                  borderColor: levelInfo.current.color,
                  color: levelInfo.current.color,
                  fontSize: '0.82rem'
                }}
              >
                Level {levelInfo.current.level}: {levelInfo.current.name}
              </span>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                {levelInfo.current.perk}
              </span>
            </div>
            <div className="font-mono" style={{ fontSize: '0.86rem', color: 'var(--accent-secondary-bright)' }}>
              {state.totalXp.toLocaleString()} XP
              {levelInfo.next ? ` · ${levelInfo.xpRemaining} XP to ${levelInfo.next.name}` : ' · MAX RANK'}
            </div>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${levelInfo.progressPercent}%` }} />
          </div>
        </div>
      </section>

      {/* Core HUD Metrics */}
      <section className="grid grid-4">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', fontWeight: 600 }}>Daily Streak</span>
            <Flame size={20} color="var(--streak-fire)" />
          </div>
          <div className="font-display" style={{ fontSize: '1.85rem', fontWeight: 700, marginTop: 8 }}>
            {effectiveStreak} {effectiveStreak === 1 ? 'Day' : 'Days'}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4 }}>
            Best streak: {state.bestStreak} days
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', fontWeight: 600 }}>Total XP & Accuracy</span>
            <Zap size={20} color="var(--accent-secondary-bright)" />
          </div>
          <div className="font-display font-mono" style={{ fontSize: '1.85rem', fontWeight: 700, marginTop: 8 }}>
            {state.totalXp.toLocaleString()}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4 }}>
            {state.totalCorrect}/{state.totalAttempted} solved ({accuracy}% acc)
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', fontWeight: 600 }}>Coins Balance</span>
            <Coins size={20} color="var(--coin-gold)" />
          </div>
          <div className="font-display font-mono" style={{ fontSize: '1.85rem', fontWeight: 700, marginTop: 8 }}>
            {state.coins.toLocaleString()}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4 }}>
            <Link to="/achievements" style={{ color: 'var(--accent-secondary-bright)' }}>
              Spend in Rewards Armory →
            </Link>
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', fontWeight: 600 }}>Quest Lives</span>
            <Target size={20} color="#ef4444" />
          </div>
          <div style={{ marginTop: 12, marginBottom: 8 }}>
            <LivesDisplay lives={3} maxLives={3} size={24} />
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            3 lives restored at start of every run
          </div>
        </div>
      </section>

      {/* Daily Quest + Game Modes */}
      <section className="dashboard-split">
        {/* Daily Quest Featured Card */}
        <div
          className="card card-interactive"
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background: isDailyQuestCompletedToday
              ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(17, 24, 44, 0.95))'
              : 'linear-gradient(135deg, rgba(139, 92, 246, 0.18), rgba(6, 182, 212, 0.1))',
            borderColor: isDailyQuestCompletedToday ? 'rgba(34, 197, 94, 0.38)' : 'var(--border-glow)'
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span className="tag tag-purple">
                <Sparkles size={13} />
                Daily Quest
              </span>
              {isDailyQuestCompletedToday ? (
                <span className="tag tag-easy">
                  <CheckCircle2 size={13} />
                  Completed Today
                </span>
              ) : (
                <span className="tag tag-medium">
                  <Clock size={13} />
                  Ready Now
                </span>
              )}
            </div>

            <h2 style={{ fontSize: '1.45rem', marginBottom: 8 }}>
              {isDailyQuestCompletedToday
                ? 'Today’s Daily Quest Cleared!'
                : 'Daily 5-Question Aptitude Hunt'}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem', marginBottom: 18 }}>
              {isDailyQuestCompletedToday
                ? 'Your daily streak is locked in for today. You can replay today’s set for extra warm-up XP or jump into Survival & Boss Battle.'
                : 'Answer 5 mixed Quantitative & Logical questions before losing your 3 lives to grow your daily streak and earn +50 Bonus XP & +30 Coins.'}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div style={{ display: 'flex', gap: 14, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              <span>5 Questions</span>
              <span>•</span>
              <span>1.2x XP</span>
              <span>•</span>
              <span>+1 Streak</span>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate('/quiz?mode=daily')}
            >
              <Play size={16} />
              {isDailyQuestCompletedToday ? 'Replay Daily Set' : 'Start Daily Quest'}
            </button>
          </div>
        </div>

        {/* Quick Game Modes */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h3 className="section-title" style={{ marginBottom: 4 }}>
            <Swords size={18} color="var(--accent-secondary-bright)" />
            Game Modes
          </h3>

          <button
            type="button"
            onClick={() => navigate('/quiz?mode=survival')}
            className="quiz-option"
            style={{ padding: '12px 14px' }}
          >
            <div className="option-letter" style={{ background: 'rgba(6, 182, 212, 0.16)', color: 'var(--accent-secondary-bright)' }}>
              <Shield size={17} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>Survival Mode</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                3 lives · Rising difficulty · Endless streak
              </div>
            </div>
            <ArrowRight size={16} color="var(--text-muted)" />
          </button>

          <button
            type="button"
            onClick={() => navigate('/quiz?mode=boss')}
            className="quiz-option"
            style={{ padding: '12px 14px' }}
          >
            <div className="option-letter" style={{ background: 'rgba(236, 72, 153, 0.16)', color: '#f472b6' }}>
              <Crown size={17} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>Boss Battle</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                10 tough questions · 45s timer · 1.5x XP
              </div>
            </div>
            <ArrowRight size={16} color="var(--text-muted)" />
          </button>

          <button
            type="button"
            onClick={() => navigate('/topics')}
            className="quiz-option"
            style={{ padding: '12px 14px' }}
          >
            <div className="option-letter" style={{ background: 'rgba(139, 92, 246, 0.18)', color: '#c4b5fd' }}>
              <Target size={17} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>Custom Practice</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Pick any of 18 topics & difficulty level
              </div>
            </div>
            <ArrowRight size={16} color="var(--text-muted)" />
          </button>
        </div>
      </section>

      {/* Weekly Activity Chart & Recent Performance */}
      <section className="dashboard-split">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 className="section-title">
              <TrendingUp size={18} color="var(--accent-secondary-bright)" />
              Weekly Activity (XP Earned)
            </h3>
            <span className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Last 7 days
            </span>
          </div>
          <div style={{ width: '100%', height: 230 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyData} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="xpAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.55} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0b1020',
                    border: '1px solid rgba(139, 92, 246, 0.4)',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    fontSize: '0.84rem'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="xp"
                  name="XP Earned"
                  stroke="#22d3ee"
                  strokeWidth={2.5}
                  fill="url(#xpAreaGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h3 className="section-title">Recent Performance</h3>
            <Link to="/profile" style={{ fontSize: '0.82rem', color: 'var(--accent-secondary-bright)' }}>
              Full history →
            </Link>
          </div>

          {state.quizHistory.length === 0 ? (
            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '28px 14px',
                color: 'var(--text-muted)'
              }}
            >
              <Target size={32} style={{ marginBottom: 10, opacity: 0.55 }} />
              <div style={{ fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 4 }}>
                No quests logged yet
              </div>
              <div style={{ fontSize: '0.84rem', marginBottom: 14 }}>
                Complete your first quiz to see accuracy, XP gains, and activity trends.
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => navigate('/quiz?mode=daily')}
              >
                Start Daily Quest
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {state.quizHistory.slice(0, 4).map((run) => (
                <div
                  key={run.id}
                  style={{
                    padding: '11px 14px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                      {run.modeLabel} · <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{run.topicLabel}</span>
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      {formatRelativeDate(run.completedAt)}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div className="font-mono" style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--accent-secondary-bright)' }}>
                      +{run.xpEarned} XP
                    </div>
                    <div style={{ fontSize: '0.76rem', color: run.accuracy >= 70 ? '#4ade80' : '#fbbf24' }}>
                      {run.correctCount}/{run.answeredCount} ({run.accuracy}%)
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Topic Quick Selection */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h3 className="section-title">Quick Topic Selection</h3>
          <Link to="/topics" style={{ fontSize: '0.86rem', color: 'var(--accent-secondary-bright)', fontWeight: 600 }}>
            View all 18 topics →
          </Link>
        </div>
        <div className="grid grid-3">
          {featuredTopics.map((topic) => {
            const stats = state.topicStats[topic.name];
            const topicAcc = stats?.attempted
              ? Math.round((stats.correct / stats.attempted) * 100)
              : null;
            return (
              <div
                key={topic.id}
                className="card card-interactive"
                style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}
                onClick={() => navigate(`/quiz?mode=practice&topic=${encodeURIComponent(topic.name)}`)}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 11,
                      background: 'var(--accent-gradient-soft)',
                      border: '1px solid var(--border-glow)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent-secondary-bright)',
                      flexShrink: 0
                    }}
                  >
                    <DynamicIcon name={topic.icon} size={20} />
                  </div>
                  <span className="glass-badge" style={{ fontSize: '0.7rem' }}>
                    {topic.category === 'Quantitative Aptitude' ? 'Quant' : 'Logical'}
                  </span>
                </div>

                <div>
                  <h4 style={{ fontSize: '1.02rem', marginBottom: 4 }}>{topic.name}</h4>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    {topic.description}
                  </p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  <span>
                    {topicAcc !== null ? `${topicAcc}% accuracy (${stats.attempted} Qs)` : 'Not practiced yet'}
                  </span>
                  <span style={{ color: 'var(--accent-secondary-bright)', fontWeight: 600 }}>Practice →</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Achievement Showcase */}
      <section className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h3 className="section-title">
            Achievement Showcase ({state.unlockedAchievements.length}/{ACHIEVEMENTS.length})
          </h3>
          <Link to="/achievements" style={{ fontSize: '0.86rem', color: 'var(--accent-secondary-bright)', fontWeight: 600 }}>
            All achievements & rewards →
          </Link>
        </div>

        <div className="grid grid-4">
          {showcaseAchievements.map((ach) => {
            const unlocked = state.unlockedAchievements.includes(ach.id);
            const prog = ach.getProgress(state);
            const pct = Math.min(100, Math.round((prog.current / prog.target) * 100));
            return (
              <div
                key={ach.id}
                style={{
                  padding: 15,
                  borderRadius: 'var(--radius-md)',
                  background: unlocked ? 'var(--accent-gradient-soft)' : 'var(--bg-secondary)',
                  border: `1px solid ${unlocked ? 'var(--border-glow)' : 'var(--border-subtle)'}`,
                  opacity: unlocked ? 1 : 0.78
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <DynamicIcon
                    name={ach.icon}
                    size={22}
                    color={unlocked ? 'var(--accent-secondary-bright)' : 'var(--text-muted)'}
                  />
                  <span className={`tag ${unlocked ? 'tag-easy' : 'tag-purple'}`}>
                    {unlocked ? 'Unlocked' : ach.rarity}
                  </span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.94rem', marginBottom: 3 }}>{ach.title}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: 10 }}>
                  {ach.description}
                </div>
                <div className="progress-track" style={{ height: 6 }}>
                  <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
