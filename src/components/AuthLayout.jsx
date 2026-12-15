import React from 'react';
import { AlertTriangle, Shield, Zap, Flame, Trophy } from 'lucide-react';
import { BenthuntLogo } from './Logo';
import { useAuth } from '../context/AuthContext';

export function AuthLayout({ title, subtitle, children }) {
  const { isConfigured, configError } = useAuth();

  return (
    <div
      style={{
        minHeight: '100vh',
        background:
          'radial-gradient(circle at 15% 15%, rgba(139, 92, 246, 0.2), transparent 38%), radial-gradient(circle at 85% 20%, rgba(6, 182, 212, 0.16), transparent 35%), var(--bg-primary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '28px 18px'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 1020,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: 24,
          alignItems: 'stretch'
        }}
      >
        {/* Left Branding & Gaming Showcase Panel */}
        <div
          className="card card-hero"
          style={{
            padding: 32,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 24
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <BenthuntLogo size={44} />
              <div>
                <div className="brand-title" style={{ fontSize: '1.5rem' }}>Benthunt</div>
                <span className="brand-tagline" style={{ fontSize: '0.8rem' }}>
                  Train Your Aptitude. Hunt Your Score.
                </span>
              </div>
            </div>

            <span className="tag tag-cyan" style={{ marginBottom: 14 }}>
              Placement Aptitude Arena
            </span>
            <h1 className="page-title" style={{ fontSize: '2rem', lineHeight: 1.2, marginBottom: 12 }}>
              Level Up Your Daily Placement Prep.
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: 0 }}>
              Sync your XP, daily streaks, coins, unlocked themes, and 108+ aptitude challenges securely across every session.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', borderRadius: 'var(--radius-md)', background: 'rgba(6, 9, 19, 0.5)', border: '1px solid var(--border-subtle)' }}>
              <Zap size={18} color="var(--accent-secondary-bright)" />
              <span style={{ fontSize: '0.88rem' }}>Earn XP & climb 6 ranks from Rookie to Placement Beast</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', borderRadius: 'var(--radius-md)', background: 'rgba(6, 9, 19, 0.5)', border: '1px solid var(--border-subtle)' }}>
              <Flame size={18} color="var(--streak-fire)" />
              <span style={{ fontSize: '0.88rem' }}>Daily Quests, Survival Gauntlet & Timed Boss Battles</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', borderRadius: 'var(--radius-md)', background: 'rgba(6, 9, 19, 0.5)', border: '1px solid var(--border-subtle)' }}>
              <Shield size={18} color="#4ade80" />
              <span style={{ fontSize: '0.88rem' }}>Private cloud progress protected by Row Level Security</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', borderRadius: 'var(--radius-md)', background: 'rgba(6, 9, 19, 0.5)', border: '1px solid var(--border-subtle)' }}>
              <Trophy size={18} color="var(--coin-gold)" />
              <span style={{ fontSize: '0.88rem' }}>Safe migration for existing LocalStorage progress</span>
            </div>
          </div>
        </div>

        {/* Right Auth Form Card */}
        <div className="card" style={{ padding: 32, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ marginBottom: 22 }}>
            <h2 style={{ fontSize: '1.55rem', marginBottom: 6 }}>{title}</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>{subtitle}</p>
          </div>

          {!isConfigured && (
            <div
              role="alert"
              style={{
                marginBottom: 18,
                padding: '14px 16px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(245, 158, 11, 0.12)',
                border: '1px solid rgba(245, 158, 11, 0.42)',
                color: '#fde68a',
                fontSize: '0.85rem',
                lineHeight: 1.5
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 6 }}>
                <AlertTriangle size={17} color="#fbbf24" />
                Supabase Setup Required
              </div>
              <div>{configError}</div>
            </div>
          )}

          {children}
        </div>
      </div>
    </div>
  );
}
