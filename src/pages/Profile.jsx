import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, Save, Flame, Zap, Coins, Award, Clock, Mail, LogOut, Medal } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { useAuth } from '../context/AuthContext';
import { LEVELS } from '../data/levels';
import { ACHIEVEMENTS } from '../data/achievements';
import { AVATAR_OPTIONS, REWARD_BADGES } from '../data/rewards';
import { formatRelativeDate } from '../utils/dateUtils';
import { DynamicIcon } from '../components/DynamicIcon';

const EXAM_TARGETS = [
  'Campus Placement Drive',
  'TCS NQT / Digital',
  'Infosys / Cognizant / Wipro',
  'AMCAT / CoCubes',
  'Product Company Aptitude',
  'CAT / Quantitative Prep'
];

export default function Profile() {
  const { state, effectiveStreak, levelInfo, updateProfile } = useGame();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState(state.profile.username);
  const [avatarId, setAvatarId] = useState(state.profile.avatarId);
  const [targetExam, setTargetExam] = useState(state.profile.targetExam);
  const [savedNotice, setSavedNotice] = useState(false);

  // Sync form inputs whenever cloud profile finishes loading
  useEffect(() => {
    setUsername(state.profile.username);
    setAvatarId(state.profile.avatarId);
    setTargetExam(state.profile.targetExam);
  }, [state.profile.username, state.profile.avatarId, state.profile.targetExam]);

  const equippedBadge =
    REWARD_BADGES.find((b) => b.id === state.equippedBadge) || REWARD_BADGES[0];

  const unlockedAchievementItems = ACHIEVEMENTS.filter((a) =>
    state.unlockedAchievements.includes(a.id)
  );

  const accuracy =
    state.totalAttempted > 0
      ? Math.round((state.totalCorrect / state.totalAttempted) * 100)
      : 0;

  const handleSave = (e) => {
    e.preventDefault();
    const cleaned = username.trim() || 'Hunter_01';
    updateProfile({ username: cleaned, avatarId, targetExam });
    setUsername(cleaned);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/login', { replace: true });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Hunter Profile</h1>
          <p className="page-subtitle">
            Manage your account identity, view unlocked achievements, and track rank progression.
          </p>
        </div>

        <button type="button" className="btn btn-danger" onClick={handleLogout}>
          <LogOut size={16} />
          Logout
        </button>
      </div>

      <div className="dashboard-split">
        {/* Editable Profile Form */}
        <form className="card" onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 18,
                  background: 'var(--accent-gradient-soft)',
                  border: '2px solid var(--border-glow)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem'
                }}
              >
                {(AVATAR_OPTIONS.find((a) => a.id === avatarId) || AVATAR_OPTIONS[0]).glyph}
              </div>
              <div>
                <h2 style={{ fontSize: '1.35rem' }}>{state.profile.username}</h2>
                {user?.email && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                    <Mail size={13} />
                    <span>{user.email}</span>
                  </div>
                )}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6, flexWrap: 'wrap' }}>
                  <span className="glass-badge" style={{ color: levelInfo.current.color }}>
                    Lv.{levelInfo.current.level} {levelInfo.current.name}
                  </span>
                  <span className="glass-badge" style={{ color: equippedBadge.color }}>
                    <DynamicIcon name={equippedBadge.icon} size={13} color={equippedBadge.color} />
                    {equippedBadge.name}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="profile-username" style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: 6, color: 'var(--text-secondary)' }}>
              Display Name
            </label>
            <input
              id="profile-username"
              type="text"
              maxLength={32}
              className="input-field"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: 8, color: 'var(--text-secondary)' }}>
              Select Avatar
            </label>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {AVATAR_OPTIONS.map((av) => (
                <button
                  key={av.id}
                  type="button"
                  onClick={() => setAvatarId(av.id)}
                  style={{
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-md)',
                    background: avatarId === av.id ? 'var(--accent-gradient-soft)' : 'var(--bg-secondary)',
                    border: `1px solid ${avatarId === av.id ? 'var(--border-glow)' : 'var(--border-subtle)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: '0.85rem'
                  }}
                >
                  <span style={{ fontSize: '1.2rem' }}>{av.glyph}</span>
                  <span>{av.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="profile-target" style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: 6, color: 'var(--text-secondary)' }}>
              Target Placement Track
            </label>
            <select
              id="profile-target"
              className="select-field"
              value={targetExam}
              onChange={(e) => setTargetExam(e.target.value)}
            >
              {EXAM_TARGETS.map((ex) => (
                <option key={ex} value={ex}>{ex}</option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            {savedNotice ? (
              <span style={{ color: '#4ade80', fontSize: '0.86rem', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Check size={16} /> Profile updated &amp; synced!
              </span>
            ) : (
              <span />
            )}
            <button type="submit" className="btn btn-primary">
              <Save size={16} />
              Save Profile
            </button>
          </div>
        </form>

        {/* Career Summary & Level Roadmap */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="card">
            <h3 className="section-title" style={{ marginBottom: 14 }}>Career Stats</h3>
            <div className="grid grid-2" style={{ gap: 12 }}>
              <div style={{ padding: 12, borderRadius: 'var(--radius-md)', background: 'var(--bg-secondary)' }}>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Total XP</div>
                <div className="font-mono" style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-secondary-bright)', display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Zap size={16} /> {state.totalXp.toLocaleString()}
                </div>
              </div>

              <div style={{ padding: 12, borderRadius: 'var(--radius-md)', background: 'var(--bg-secondary)' }}>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Coins</div>
                <div className="font-mono" style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--coin-gold)', display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Coins size={16} /> {state.coins.toLocaleString()}
                </div>
              </div>

              <div style={{ padding: 12, borderRadius: 'var(--radius-md)', background: 'var(--bg-secondary)' }}>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Streak / Best</div>
                <div className="font-mono" style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--streak-fire)', display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Flame size={16} /> {effectiveStreak}d / {state.bestStreak}d
                </div>
              </div>

              <div style={{ padding: 12, borderRadius: 'var(--radius-md)', background: 'var(--bg-secondary)' }}>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Achievements</div>
                <div className="font-mono" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#4ade80', display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Medal size={16} /> {unlockedAchievementItems.length}/{ACHIEVEMENTS.length}
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {accuracy}% accuracy ({state.totalCorrect}/{state.totalAttempted})
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="section-title" style={{ marginBottom: 12 }}>
              <Award size={18} color="var(--accent-secondary-bright)" />
              Rank Progression Roadmap
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {LEVELS.map((lvl) => {
                const unlocked = state.totalXp >= lvl.minXp;
                const isCurrent = levelInfo.current.level === lvl.level;
                return (
                  <div
                    key={lvl.level}
                    style={{
                      padding: '9px 12px',
                      borderRadius: 'var(--radius-sm)',
                      background: isCurrent ? 'var(--accent-gradient-soft)' : 'var(--bg-secondary)',
                      border: `1px solid ${isCurrent ? 'var(--border-glow)' : 'var(--border-subtle)'}`,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      opacity: unlocked ? 1 : 0.6
                    }}
                  >
                    <div>
                      <span style={{ fontWeight: 700, color: lvl.color, fontSize: '0.9rem' }}>
                        Lv.{lvl.level} · {lvl.name}
                      </span>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{lvl.perk}</div>
                    </div>
                    <span className="font-mono" style={{ fontSize: '0.78rem', color: unlocked ? '#4ade80' : 'var(--text-muted)' }}>
                      {lvl.minXp.toLocaleString()} XP
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Achievements Preview */}
      <section className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h3 className="section-title">
            <Medal size={18} color="var(--accent-secondary-bright)" />
            Unlocked Achievements ({unlockedAchievementItems.length}/{ACHIEVEMENTS.length})
          </h3>
          <Link to="/achievements" style={{ fontSize: '0.84rem', color: 'var(--accent-secondary-bright)', fontWeight: 600 }}>
            View all &amp; Rewards Armory →
          </Link>
        </div>
        {unlockedAchievementItems.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', margin: 0 }}>
            No achievements unlocked yet. Complete your first Daily Quest to earn your first badge!
          </p>
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {unlockedAchievementItems.map((ach) => (
              <div
                key={ach.id}
                className="glass-badge"
                style={{ padding: '8px 12px', borderColor: 'var(--border-glow)', background: 'var(--accent-gradient-soft)' }}
              >
                <DynamicIcon name={ach.icon} size={15} color="var(--accent-secondary-bright)" />
                <span>{ach.title}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Full Quiz History */}
      <section className="card">
        <h3 className="section-title" style={{ marginBottom: 14 }}>
          <Clock size={18} color="var(--accent-secondary-bright)" />
          Session History ({state.quizHistory.length})
        </h3>
        {state.quizHistory.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', margin: 0 }}>
            No completed sessions yet. Start practicing to build your session log.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {state.quizHistory.slice(0, 15).map((run) => (
              <div
                key={run.id}
                style={{
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 10
                }}
              >
                <div>
                  <div style={{ fontWeight: 600 }}>
                    {run.modeLabel} · <span style={{ color: 'var(--text-secondary)' }}>{run.topicLabel}</span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {formatRelativeDate(run.completedAt)} {run.failedByLives ? '· Ended (0 lives)' : ''}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span className={`tag ${run.accuracy >= 70 ? 'tag-easy' : 'tag-medium'}`}>
                    {run.correctCount}/{run.answeredCount} ({run.accuracy}%)
                  </span>
                  <span className="font-mono" style={{ fontWeight: 700, color: 'var(--accent-secondary-bright)' }}>
                    +{run.xpEarned} XP
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
