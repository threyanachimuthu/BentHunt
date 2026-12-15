import React, { useMemo, useState } from 'react';
import { Trophy, Info, Flame, Zap } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { DEMO_LEADERBOARD_USERS } from '../data/leaderboard';
import { getLevelInfo } from '../data/levels';
import { REWARD_BADGES } from '../data/rewards';
import { getWeeklyXpScore } from '../utils/gamification';

export default function Leaderboard() {
  const { state, effectiveStreak } = useGame();
  const [sortBy, setSortBy] = useState('totalXp');

  const userWeeklyScore = useMemo(
    () => getWeeklyXpScore(state.quizHistory),
    [state.quizHistory]
  );

  const equippedBadge =
    REWARD_BADGES.find((b) => b.id === state.equippedBadge)?.name || 'Hunter Recruit';

  const rankedEntries = useMemo(() => {
    const currentUserEntry = {
      id: 'local-user',
      username: state.profile.username,
      totalXp: state.totalXp,
      weeklyScore: userWeeklyScore,
      streak: effectiveStreak,
      badge: equippedBadge,
      isSample: false
    };

    const combined = [...DEMO_LEADERBOARD_USERS, currentUserEntry].map((entry) => ({
      ...entry,
      levelInfo: getLevelInfo(entry.totalXp).current
    }));

    combined.sort((a, b) => {
      if (sortBy === 'weeklyScore') {
        return b.weeklyScore - a.weeklyScore || b.totalXp - a.totalXp;
      }
      return b.totalXp - a.totalXp || b.weeklyScore - a.weeklyScore;
    });

    return combined;
  }, [state.profile.username, state.totalXp, userWeeklyScore, effectiveStreak, equippedBadge, sortBy]);

  const userRank = rankedEntries.findIndex((e) => !e.isSample) + 1;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Demo Leaderboard</h1>
          <p className="page-subtitle">
            Benchmark your local XP and weekly momentum against sample placement competitors.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className={`btn btn-sm ${sortBy === 'totalXp' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setSortBy('totalXp')}
          >
            All-Time XP
          </button>
          <button
            type="button"
            className={`btn btn-sm ${sortBy === 'weeklyScore' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setSortBy('weeklyScore')}
          >
            Weekly Score
          </button>
        </div>
      </div>

      {/* Explicit Demo Notice */}
      <div
        className="card"
        style={{
          padding: '14px 18px',
          background: 'rgba(6, 182, 212, 0.08)',
          borderColor: 'rgba(6, 182, 212, 0.35)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Info size={19} color="var(--accent-secondary-bright)" style={{ flexShrink: 0 }} />
          <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--text-primary)' }}>Demo Mode Notice:</strong>{' '}
            Entries marked <span className="tag tag-purple" style={{ padding: '1px 7px' }}>Sample User</span>{' '}
            are static offline benchmark profiles. Only your highlighted row (<strong style={{ color: 'var(--accent-secondary-bright)' }}>You</strong>) tracks your real account progress.
          </span>
        </div>
        <span className="font-mono tag tag-cyan">Your Current Rank: #{userRank}</span>
      </div>

      {/* Leaderboard Table Card */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: 640 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-subtle)', background: 'rgba(255,255,255,0.02)' }}>
                <th style={{ padding: '14px 18px', fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Rank</th>
                <th style={{ padding: '14px 18px', fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Player</th>
                <th style={{ padding: '14px 18px', fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Level</th>
                <th style={{ padding: '14px 18px', fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Streak</th>
                <th style={{ padding: '14px 18px', fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', textAlign: 'right' }}>Weekly Score</th>
                <th style={{ padding: '14px 18px', fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', textAlign: 'right' }}>Total XP</th>
              </tr>
            </thead>
            <tbody>
              {rankedEntries.map((row, idx) => {
                const rank = idx + 1;
                const isUser = !row.isSample;
                return (
                  <tr
                    key={row.id}
                    style={{
                      borderBottom: '1px solid var(--border-subtle)',
                      background: isUser ? 'var(--accent-gradient-soft)' : 'transparent'
                    }}
                  >
                    <td style={{ padding: '14px 18px', fontWeight: 700 }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        {rank <= 3 && (
                          <Trophy
                            size={16}
                            color={rank === 1 ? '#fbbf24' : rank === 2 ? '#cbd5e1' : '#d97706'}
                          />
                        )}
                        <span className="font-mono">#{rank}</span>
                      </div>
                    </td>

                    <td style={{ padding: '14px 18px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                        <span style={{ fontWeight: 700, color: isUser ? 'var(--accent-secondary-bright)' : 'var(--text-primary)' }}>
                          {row.username}
                        </span>
                        {isUser ? (
                          <span className="tag tag-cyan">You</span>
                        ) : (
                          <span className="tag tag-purple">Sample User</span>
                        )}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>
                        {row.badge}
                      </div>
                    </td>

                    <td style={{ padding: '14px 18px' }}>
                      <span
                        className="glass-badge"
                        style={{ color: row.levelInfo.color, borderColor: row.levelInfo.color }}
                      >
                        Lv.{row.levelInfo.level} · {row.levelInfo.name}
                      </span>
                    </td>

                    <td style={{ padding: '14px 18px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.88rem' }}>
                        <Flame size={15} color="var(--streak-fire)" />
                        {row.streak}d
                      </span>
                    </td>

                    <td style={{ padding: '14px 18px', textAlign: 'right' }}>
                      <span className="font-mono" style={{ fontWeight: 600 }}>
                        {row.weeklyScore.toLocaleString()} XP
                      </span>
                    </td>

                    <td style={{ padding: '14px 18px', textAlign: 'right' }}>
                      <span className="font-mono" style={{ fontWeight: 700, color: 'var(--accent-secondary-bright)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Zap size={14} />
                        {row.totalXp.toLocaleString()}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
