import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Compass,
  Swords,
  Trophy,
  Medal,
  User,
  Settings,
  Flame,
  Coins,
  Zap,
  Menu,
  X,
  LogOut,
  Cloud,
  CloudOff
} from 'lucide-react';
import { BenthuntLogo } from './Logo';
import { LivesDisplay } from './LivesDisplay';
import { useGame } from '../context/GameContext';
import { useAuth } from '../context/AuthContext';
import { AVATAR_OPTIONS } from '../data/rewards';

const NAV_LINKS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/topics', label: 'Topic Explorer', icon: Compass },
  { to: '/quiz', label: 'Battle Arena', icon: Swords },
  { to: '/achievements', label: 'Achievements', icon: Medal },
  { to: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { to: '/profile', label: 'Profile', icon: User },
  { to: '/settings', label: 'Settings', icon: Settings }
];

const MOBILE_TABS = [
  { to: '/', label: 'Home', icon: LayoutDashboard },
  { to: '/topics', label: 'Topics', icon: Compass },
  { to: '/quiz', label: 'Play', icon: Swords },
  { to: '/achievements', label: 'Awards', icon: Medal },
  { to: '/leaderboard', label: 'Ranks', icon: Trophy }
];

export function Layout({ children }) {
  const { state, effectiveStreak, levelInfo, syncStatus, syncMessage, setSyncMessage } = useGame();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const avatar = AVATAR_OPTIONS.find((a) => a.id === state.profile.avatarId) || AVATAR_OPTIONS[0];

  const handleLogout = async () => {
    setSidebarOpen(false);
    await signOut();
    navigate('/login', { replace: true });
  };

  return (
    <div className="app-shell">
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand" style={{ justifyContent: 'space-between' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 11 }} onClick={() => setSidebarOpen(false)}>
            <BenthuntLogo size={38} />
            <div>
              <div className="brand-title">Benthunt</div>
              <span className="brand-tagline">Hunt Your Score</span>
            </div>
          </Link>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Close menu"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: 'var(--accent-gradient-soft)',
                border: '1px solid var(--border-glow)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem'
              }}
            >
              {avatar.glyph}
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {state.profile.username}
              </div>
              <div style={{ fontSize: '0.75rem', color: levelInfo.current.color, fontWeight: 600 }}>
                Lv.{levelInfo.current.level} · {levelInfo.current.name}
              </div>
            </div>
          </div>

          <div className="progress-track" style={{ height: 7 }}>
            <div className="progress-fill" style={{ width: `${levelInfo.progressPercent}%` }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 6 }}>
            <span>{state.totalXp.toLocaleString()} XP</span>
            <span>{levelInfo.next ? `${levelInfo.xpRemaining} to ${levelInfo.next.name}` : 'Max Rank'}</span>
          </div>

          {user?.email && (
            <div
              style={{
                fontSize: '0.72rem',
                color: 'var(--text-muted)',
                marginTop: 8,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap'
              }}
              title={user.email}
            >
              {user.email}
            </div>
          )}

          <button
            type="button"
            onClick={handleLogout}
            className="btn btn-secondary btn-sm"
            style={{ width: '100%', marginTop: 10, justifyContent: 'center' }}
          >
            <LogOut size={14} />
            Logout
          </button>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Open navigation menu"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={20} />
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="glass-badge" style={{ color: levelInfo.current.color }}>
                {levelInfo.current.name}
              </span>
            </div>
          </div>

          <div className="topbar-stats">
            <div
              className="stat-pill"
              title={syncStatus === 'error' ? syncMessage : 'Cloud sync status'}
              style={{ padding: '6px 10px' }}
            >
              {syncStatus === 'error' ? (
                <CloudOff size={15} color="#f87171" />
              ) : (
                <Cloud size={15} color={syncStatus === 'syncing' || syncStatus === 'loading' ? '#fbbf24' : '#4ade80'} />
              )}
              <span className="stat-label" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {syncStatus === 'loading'
                  ? 'Loading...'
                  : syncStatus === 'syncing'
                    ? 'Syncing...'
                    : syncStatus === 'error'
                      ? 'Sync Issue'
                      : 'Synced'}
              </span>
            </div>

            <div className="stat-pill" title="Daily Quest Streak">
              <Flame size={16} color="var(--streak-fire)" />
              <span>{effectiveStreak}</span>
              <span className="stat-label" style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Streak</span>
            </div>

            <div className="stat-pill" title="Total Experience Points">
              <Zap size={16} color="var(--accent-secondary-bright)" />
              <span className="font-mono">{state.totalXp.toLocaleString()}</span>
              <span className="stat-label" style={{ color: 'var(--text-muted)', fontWeight: 500 }}>XP</span>
            </div>

            <div className="stat-pill" title="Coins Balance">
              <Coins size={16} color="var(--coin-gold)" />
              <span className="font-mono">{state.coins.toLocaleString()}</span>
              <span className="stat-label" style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Coins</span>
            </div>

            <div className="stat-pill" title="Lives per Quest Run">
              <LivesDisplay lives={3} maxLives={3} size={15} />
            </div>
          </div>
        </header>

        <main className="page-content">
          {syncMessage && (
            <div
              className="card"
              style={{
                marginBottom: 18,
                padding: '10px 14px',
                borderColor: syncStatus === 'error' ? 'rgba(239,68,68,0.4)' : 'var(--border-glow)',
                background: syncStatus === 'error' ? 'rgba(239,68,68,0.12)' : 'var(--accent-gradient-soft)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 10
              }}
            >
              <span style={{ fontSize: '0.86rem', fontWeight: 600 }}>{syncMessage}</span>
              <button type="button" className="btn btn-sm btn-secondary" onClick={() => setSyncMessage('')}>
                Dismiss
              </button>
            </div>
          )}
          {children}
        </main>
      </div>

      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        {MOBILE_TABS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
