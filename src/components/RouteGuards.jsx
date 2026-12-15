import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BenthuntLogo } from './Logo';

function AuthLoadingScreen({ message = 'Connecting to Benthunt Arena...' }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg-primary)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        padding: 24
      }}
    >
      <div className="pulse-glow" style={{ borderRadius: 16 }}>
        <BenthuntLogo size={54} />
      </div>
      <div className="font-display" style={{ fontSize: '1.15rem', fontWeight: 600 }}>
        {message}
      </div>
      <div className="progress-track" style={{ width: 220, height: 6 }}>
        <div className="progress-fill" style={{ width: '65%' }} />
      </div>
    </div>
  );
}

export function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <AuthLoadingScreen />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}

export function PublicOnlyRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <AuthLoadingScreen message="Checking Hunter Session..." />;
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
}
