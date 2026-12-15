import React from 'react';
import { Cloud, HardDrive, GitMerge, AlertCircle } from 'lucide-react';
import { getLevelInfo } from '../data/levels';

export function MigrationModal({
  open,
  localState,
  cloudState,
  busy,
  onMerge,
  onKeepCloud,
  onUseLocal
}) {
  if (!open || !localState || !cloudState) return null;

  const localLevel = getLevelInfo(localState.totalXp || 0).current;
  const cloudLevel = getLevelInfo(cloudState.totalXp || 0).current;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="migration-modal-title">
      <div className="modal-panel" style={{ maxWidth: 560 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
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
              color: 'var(--accent-secondary-bright)'
            }}
          >
            <AlertCircle size={20} />
          </div>
          <div>
            <h3 id="migration-modal-title" style={{ fontSize: '1.18rem' }}>
              Existing Local Progress Detected
            </h3>
            <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              Both this browser and your cloud account contain progress. Choose how to proceed safely.
            </p>
          </div>
        </div>

        <div className="grid grid-2" style={{ gap: 12, margin: '18px 0' }}>
          <div
            style={{
              padding: 14,
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 700, fontSize: '0.88rem', marginBottom: 8 }}>
              <HardDrive size={16} color="var(--accent-secondary-bright)" />
              Local Browser Save
            </div>
            <div className="font-mono" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              <div>XP: <strong style={{ color: 'var(--text-primary)' }}>{(localState.totalXp || 0).toLocaleString()}</strong> ({localLevel.name})</div>
              <div>Coins: <strong style={{ color: 'var(--coin-gold)' }}>{localState.coins}</strong></div>
              <div>Streak: <strong style={{ color: 'var(--streak-fire)' }}>{localState.streak}d</strong></div>
              <div>Quizzes: <strong>{localState.quizHistory?.length || 0}</strong></div>
            </div>
          </div>

          <div
            style={{
              padding: 14,
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-glow)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 700, fontSize: '0.88rem', marginBottom: 8 }}>
              <Cloud size={16} color="var(--accent-primary-bright)" />
              Cloud Account Save
            </div>
            <div className="font-mono" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              <div>XP: <strong style={{ color: 'var(--text-primary)' }}>{(cloudState.totalXp || 0).toLocaleString()}</strong> ({cloudLevel.name})</div>
              <div>Coins: <strong style={{ color: 'var(--coin-gold)' }}>{cloudState.coins}</strong></div>
              <div>Streak: <strong style={{ color: 'var(--streak-fire)' }}>{cloudState.streak}d</strong></div>
              <div>Quizzes: <strong>{cloudState.quizHistory?.length || 0}</strong></div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button
            type="button"
            className="btn btn-primary"
            disabled={busy}
            onClick={onMerge}
            style={{ justifyContent: 'flex-start' }}
          >
            <GitMerge size={17} />
            Smart Merge Both (Deduplicate Quizzes & Keep All Unlocks)
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            disabled={busy}
            onClick={onKeepCloud}
            style={{ justifyContent: 'flex-start' }}
          >
            <Cloud size={17} />
            Keep Cloud Progress Only (Do Not Overwrite Cloud)
          </button>

          <button
            type="button"
            className="btn btn-danger"
            disabled={busy}
            onClick={onUseLocal}
            style={{ justifyContent: 'flex-start' }}
          >
            <HardDrive size={17} />
            Replace Cloud with Local Progress
          </button>
        </div>
      </div>
    </div>
  );
}
