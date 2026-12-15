import React, { useState } from 'react';
import { Volume2, Clock, Tag, Sparkles, Download, Trash2, CheckCircle2 } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { playSound } from '../utils/sound';
import { ConfirmModal } from '../components/ConfirmModal';

export default function Settings() {
  const { state, updatePreferences, resetProgress } = useGame();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [notice, setNotice] = useState(null);

  const togglePref = (key) => {
    const nextVal = !state.preferences[key];
    updatePreferences({ [key]: nextVal });
    if (key === 'soundEffects' && nextVal) {
      playSound('correct', true);
    }
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `benthunt-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setNotice('Exported LocalStorage progress JSON backup.');
    setTimeout(() => setNotice(null), 3000);
  };

  const handleConfirmReset = async () => {
    await resetProgress();
    setConfirmOpen(false);
    setNotice('All progress, XP, streaks, coins, and history have been reset.');
    setTimeout(() => setNotice(null), 3500);
  };

  const prefItems = [
    {
      key: 'soundEffects',
      label: 'Synthesized Sound Effects',
      description: 'Play subtle audio feedback on option clicks, correct answers, and victories.',
      icon: Volume2
    },
    {
      key: 'timerEnabled',
      label: 'Question Countdown Timer',
      description: 'Enable per-question countdown timers during quests and practice sessions.',
      icon: Clock
    },
    {
      key: 'showDifficultyBadge',
      label: 'Show Difficulty Badges',
      description: 'Display Easy / Medium / Hard tags while solving active quiz questions.',
      icon: Tag
    },
    {
      key: 'reduceMotion',
      label: 'Reduce Animations',
      description: 'Minimize transition and shake motion effects across the interface.',
      icon: Sparkles
    }
  ];

  return (
    <div style={{ maxWidth: 820, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">
            Manage gameplay preferences, export your local save file, or reset progress.
          </p>
        </div>
      </div>

      {notice && (
        <div
          className="card"
          style={{
            padding: '12px 16px',
            borderColor: 'rgba(34, 197, 94, 0.4)',
            background: 'rgba(34, 197, 94, 0.12)',
            display: 'flex',
            alignItems: 'center',
            gap: 10
          }}
        >
          <CheckCircle2 size={18} color="#4ade80" />
          <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{notice}</span>
        </div>
      )}

      {/* Preferences */}
      <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <h2 className="section-title" style={{ marginBottom: 4 }}>Gameplay Preferences</h2>

        {prefItems.map((item) => {
          const Icon = item.icon;
          const active = Boolean(state.preferences[item.key]);
          return (
            <div
              key={item.key}
              style={{
                padding: '14px 16px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 16
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Icon size={20} color="var(--accent-secondary-bright)" />
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{item.label}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.description}</div>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={active}
                aria-label={item.label}
                className={`switch ${active ? 'on' : ''}`}
                onClick={() => togglePref(item.key)}
              >
                <span className="switch-knob" />
              </button>
            </div>
          );
        })}
      </section>

      {/* Data & Storage */}
      <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <h2 className="section-title">Save Data & Reset</h2>

        <div
          style={{
            padding: '14px 16px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12
          }}
        >
          <div>
            <div style={{ fontWeight: 600 }}>Export LocalStorage Backup</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Download your XP, streaks, achievements, and session history as a JSON file.
            </div>
          </div>
          <button type="button" className="btn btn-secondary" onClick={handleExport}>
            <Download size={16} />
            Export JSON
          </button>
        </div>

        <div
          style={{
            padding: '14px 16px',
            borderRadius: 'var(--radius-md)',
            background: 'rgba(239, 68, 68, 0.07)',
            border: '1px solid rgba(239, 68, 68, 0.28)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12
          }}
        >
          <div>
            <div style={{ fontWeight: 600, color: '#fca5a5' }}>Reset All Progress</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Permanently erase XP, coins, streaks, unlocked themes, and quiz history from your account.
            </div>
          </div>
          <button type="button" className="btn btn-danger" onClick={() => setConfirmOpen(true)}>
            <Trash2 size={16} />
            Reset Progress
          </button>
        </div>
      </section>

      <ConfirmModal
        open={confirmOpen}
        title="Reset All Benthunt Progress?"
        message="This will permanently clear your Total XP, Level, Daily Streak, Coins, Achievements, Unlocked Themes, and Quiz History from your account and local cache. This action cannot be undone."
        confirmLabel="Yes, Reset Everything"
        cancelLabel="Keep My Progress"
        danger
        onConfirm={handleConfirmReset}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
