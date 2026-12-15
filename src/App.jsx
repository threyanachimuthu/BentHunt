import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { GameProvider } from './context/GameContext';
import { ProtectedRoute, PublicOnlyRoute } from './components/RouteGuards';
import { Layout } from './components/Layout';
import Dashboard from './pages/Dashboard';
import Topics from './pages/Topics';
import Quiz from './pages/Quiz';
import Results from './pages/Results';
import Achievements from './pages/Achievements';
import Leaderboard from './pages/Leaderboard';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';

function NotFoundPage() {
  return (
    <div className="card" style={{ maxWidth: 520, margin: '40px auto', textAlign: 'center', padding: 36 }}>
      <h1 style={{ fontSize: '2rem', marginBottom: 8 }}>404 — Route Not Found</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>
        That arena sector does not exist. Head back to the main dashboard.
      </p>
      <Link to="/" className="btn btn-primary">
        Return to Dashboard
      </Link>
    </div>
  );
}

function ProtectedAppShell({ children }) {
  return (
    <ProtectedRoute>
      <Layout>{children}</Layout>
    </ProtectedRoute>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <GameProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Auth Routes */}
            <Route
              path="/login"
              element={
                <PublicOnlyRoute>
                  <Login />
                </PublicOnlyRoute>
              }
            />
            <Route
              path="/register"
              element={
                <PublicOnlyRoute>
                  <Register />
                </PublicOnlyRoute>
              }
            />
            <Route
              path="/forgot-password"
              element={
                <PublicOnlyRoute>
                  <ForgotPassword />
                </PublicOnlyRoute>
              }
            />
            <Route path="/reset-password" element={<ResetPassword />} />

            {/* Protected Benthunt Application Routes */}
            <Route path="/" element={<ProtectedAppShell><Dashboard /></ProtectedAppShell>} />
            <Route path="/topics" element={<ProtectedAppShell><Topics /></ProtectedAppShell>} />
            <Route path="/quiz" element={<ProtectedAppShell><Quiz /></ProtectedAppShell>} />
            <Route path="/results" element={<ProtectedAppShell><Results /></ProtectedAppShell>} />
            <Route path="/achievements" element={<ProtectedAppShell><Achievements /></ProtectedAppShell>} />
            <Route path="/leaderboard" element={<ProtectedAppShell><Leaderboard /></ProtectedAppShell>} />
            <Route path="/profile" element={<ProtectedAppShell><Profile /></ProtectedAppShell>} />
            <Route path="/settings" element={<ProtectedAppShell><Settings /></ProtectedAppShell>} />
            <Route path="*" element={<ProtectedAppShell><NotFoundPage /></ProtectedAppShell>} />
          </Routes>
        </BrowserRouter>
      </GameProvider>
    </AuthProvider>
  );
}
