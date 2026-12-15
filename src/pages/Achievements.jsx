import React, { useState } from 'react';
import { Award, Coins, Palette, ShieldCheck, Check, Lock } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { ACHIEVEMENTS } from '../data/achievements';
import { REWARD_BADGES, REWARD_THEMES } from '../data/rewards';
import { DynamicIcon } from '../components/DynamicIcon';

export default function Achievements() {
  const { state, unlockTheme, equipTheme, unlockBadge, equipBadge } = useGame();
  const [tab, setTab] = useState('achievements');
  const [filter, setFilter] = useState('All');
  const [feedbackMsg, setFeedbackMsg] = useState(null);

  const unlockedSet = new Set(state.unlockedAchievements);

  const filteredAchievements = ACHIEVEMENTS.filter((ach) => {
    const isUnlocked = unlockedSet.has(ach.id);
    if (filter === 'Unlocked') return isUnlocked;
    if (filter === 'Locked') return !isUnlocked;
    return true;
  });

  const handleThemeAction = (theme) => {
    if (state.unlockedThemes.includes(theme.id)) {
      equipTheme(theme.id);
      setFeedbackMsg(`Equipped "${theme.name}" theme!`);
      return;
    }
    const res = unlockTheme(theme.id, theme.cost);
    if (!res.ok) {
      setFeedbackMsg(`Need ${theme.cost - state.coins} more coins to unlock ${theme.name}.`);
    } else {
      setFeedbackMsg(`Unlocked and equipped "${theme.name}" theme!`);
    }
  };

  const handleBadgeAction = (badge) => {
    if (state.unlockedBadges.includes(badge.id)) {
      equipBadge(badge.id);
      setFeedbackMsg(`Equipped "${badge.name}" badge!`);
      return;
    }
    const res = unlockBadge(badge.id, badge.cost);
    if (!res.ok) {
      setFeedbackMsg(`Need ${badge.cost - state.coins} more coins to unlock ${badge.name}.`);
    } else {
      setFeedbackMsg(`Unlocked and equipped "${badge.name}" badge!`);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Achievements & Rewards</h1>
          <p className="page-subtitle">
            Unlock milestones through active practice and spend earned Coins on custom UI themes and crests.
          </p>
        </div>

        <div className="stat-pill" style={{ padding: '10px 16px' }}>
          <Coins size={18} color="var(--coin-gold)" />
          <span className="font-mono" style={{ fontSize: '1rem' }}>{state.coins.toLocaleString()}</span>
          <span style={{ color: 'var(--text-muted)' }}>Coins Available</span>
        </div>
      </div>

      {/* Section Tabs */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button
          type="button"
          className={`btn ${tab === 'achievements' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setTab('achievements')}
        >
          <Award size={17} />
          Achievements ({state.unlockedAchievements.length}/{ACHIEVEMENTS.length})
        </button>
        <button
          type="button"
          className={`btn ${tab === 'rewards' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setTab('rewards')}
        >
          <Palette size={17} />
          Rewards Armory (Themes & Badges)
        </button>
      </div>

      {feedbackMsg && (
        <div
          className="card"
          style={{
            padding: '12px 16px',
            borderColor: 'var(--border-glow)',
            background: 'var(--accent-gradient-soft)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{feedbackMsg}</span>
          <button type="button" className="btn btn-sm btn-secondary" onClick={() => setFeedbackMsg(null)}>
            Dismiss
          </button>
        </div>
      )}

      {tab === 'achievements' ? (
        <>
          <div style={{ display: 'flex', gap: 8 }}>
            {['All', 'Unlocked', 'Locked'].map((f) => (
              <button
                key={f}
                type="button"
                className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          {filteredAchievements.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: 40 }}>
              <h3 style={{ marginBottom: 6 }}>No achievements in this filter</h3>
              <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                Complete quizzes and Daily Quests to unlock achievements!
              </p>
            </div>
          ) : (
            <div className="grid grid-2">
              {filteredAchievements.map((ach) => {
                const isUnlocked = unlockedSet.has(ach.id);
                const prog = ach.getProgress(state);
                const pct = Math.min(100, Math.round((prog.current / prog.target) * 100));

                return (
                  <div
                    key={ach.id}
                    className="card"
                    style={{
                      borderColor: isUnlocked ? 'var(--border-glow)' : 'var(--border-subtle)',
                      background: isUnlocked ? 'var(--accent-gradient-soft)' : 'var(--bg-card)'
                    }}
                  >
                    <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                      <div
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: 13,
                          background: isUnlocked ? 'var(--accent-gradient)' : 'var(--bg-secondary)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: isUnlocked ? '#fff' : 'var(--text-muted)',
                          flexShrink: 0
                        }}
                      >
                        <DynamicIcon name={ach.icon} size={23} />
                      </div>

                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                          <h3 style={{ fontSize: '1.05rem' }}>{ach.title}</h3>
                          <span className={`tag ${isUnlocked ? 'tag-easy' : 'tag-purple'}`}>
                            {isUnlocked ? 'Unlocked' : ach.rarity}
                          </span>
                        </div>

                        <p style={{ margin: '0 0 12px', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                          {ach.description}
                        </p>

                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                          <span>
                            Progress: {prog.current} / {prog.target}
                          </span>
                          <span className="font-mono" style={{ color: 'var(--accent-secondary-bright)' }}>
                            +{ach.xpBonus} XP · +{ach.coinBonus} Coins
                          </span>
                        </div>
                        <div className="progress-track" style={{ height: 7 }}>
                          <div className="progress-fill" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          {/* UI Themes */}
          <section>
            <h2 className="section-title" style={{ marginBottom: 14 }}>
              <Palette size={19} color="var(--accent-secondary-bright)" />
              Unlockable UI Themes
            </h2>
            <div className="grid grid-2">
              {REWARD_THEMES.map((theme) => {
                const owned = state.unlockedThemes.includes(theme.id);
                const equipped = state.equippedTheme === theme.id;
                const affordable = state.coins >= theme.cost;

                return (
                  <div
                    key={theme.id}
                    className="card"
                    style={{
                      borderColor: equipped ? 'var(--border-glow)' : 'var(--border-subtle)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: 14
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                      <div>
                        <h3 style={{ fontSize: '1.08rem', marginBottom: 4 }}>{theme.name}</h3>
                        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                          {theme.description}
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: 5 }}>
                        {theme.previewColors.map((c) => (
                          <span
                            key={c}
                            style={{
                              width: 22,
                              height: 22,
                              borderRadius: '50%',
                              background: c,
                              border: '2px solid rgba(255,255,255,0.2)'
                            }}
                          />
                        ))}
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="font-mono" style={{ fontSize: '0.84rem', color: owned ? '#4ade80' : 'var(--coin-gold)' }}>
                        {owned ? 'Owned' : `${theme.cost} Coins`}
                      </span>
                      <button
                        type="button"
                        className={`btn btn-sm ${equipped ? 'btn-secondary' : 'btn-primary'}`}
                        disabled={equipped || (!owned && !affordable)}
                        onClick={() => handleThemeAction(theme)}
                      >
                        {equipped ? (
                          <>
                            <Check size={15} /> Equipped
                          </>
                        ) : owned ? (
                          'Equip Theme'
                        ) : (
                          <>
                            <Lock size={14} /> Unlock ({theme.cost})
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Profile Badges */}
          <section>
            <h2 className="section-title" style={{ marginBottom: 14 }}>
              <ShieldCheck size={19} color="var(--accent-secondary-bright)" />
              Profile Badges
            </h2>
            <div className="grid grid-3">
              {REWARD_BADGES.map((badge) => {
                const owned = state.unlockedBadges.includes(badge.id);
                const equipped = state.equippedBadge === badge.id;
                const affordable = state.coins >= badge.cost;

                return (
                  <div
                    key={badge.id}
                    className="card"
                    style={{
                      borderColor: equipped ? 'var(--border-glow)' : 'var(--border-subtle)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: 14
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 12,
                          background: 'var(--bg-secondary)',
                          border: `1px solid ${badge.color}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <DynamicIcon name={badge.icon} size={22} color={badge.color} />
                      </div>
                      <div>
                        <h3 style={{ fontSize: '1rem', marginBottom: 2 }}>{badge.name}</h3>
                        <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                          {badge.description}
                        </p>
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="font-mono" style={{ fontSize: '0.82rem', color: owned ? '#4ade80' : 'var(--coin-gold)' }}>
                        {owned ? 'Owned' : `${badge.cost} Coins`}
                      </span>
                      <button
                        type="button"
                        className={`btn btn-sm ${equipped ? 'btn-secondary' : 'btn-primary'}`}
                        disabled={equipped || (!owned && !affordable)}
                        onClick={() => handleBadgeAction(badge)}
                      >
                        {equipped ? 'Equipped' : owned ? 'Equip' : `Unlock (${badge.cost})`}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
