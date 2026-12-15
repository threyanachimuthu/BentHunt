import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Eye, EyeOff, CheckCircle2, AlertCircle, Save } from 'lucide-react';
import { AuthLayout } from '../components/AuthLayout';
import { useAuth } from '../context/AuthContext';

export default function ResetPassword() {
  const { updatePassword, isAuthenticated, isConfigured } = useAuth();
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [doneMsg, setDoneMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
      setErrorMsg('New password must be at least 8 characters and include letters and numbers.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    const { error } = await updatePassword(password);
    setSubmitting(false);

    if (error) {
      setErrorMsg(error.message || 'Could not update password. Your reset link may have expired.');
      return;
    }

    setDoneMsg('Password updated successfully! Redirecting to your dashboard...');
    setTimeout(() => navigate('/', { replace: true }), 1500);
  };

  return (
    <AuthLayout
      title="Set New Password"
      subtitle="Choose a strong new password for your Benthunt account."
    >
      {!isAuthenticated ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div
            style={{
              padding: '12px 14px',
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(245, 158, 11, 0.12)',
              border: '1px solid rgba(245, 158, 11, 0.35)',
              color: '#fde68a',
              fontSize: '0.88rem'
            }}
          >
            Open this page using the password recovery link sent to your email so your reset token is active.
          </div>
          <Link to="/forgot-password" className="btn btn-primary">
            Request New Reset Link
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
          {errorMsg && (
            <div
              role="alert"
              style={{
                padding: '11px 14px',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(239, 68, 68, 0.14)',
                border: '1px solid rgba(239, 68, 68, 0.38)',
                color: '#fca5a5',
                fontSize: '0.86rem',
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}
            >
              <AlertCircle size={17} style={{ flexShrink: 0 }} />
              <span>{errorMsg}</span>
            </div>
          )}

          {doneMsg && (
            <div
              role="status"
              style={{
                padding: '11px 14px',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(34, 197, 94, 0.14)',
                border: '1px solid rgba(34, 197, 94, 0.38)',
                color: '#86efac',
                fontSize: '0.86rem',
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}
            >
              <CheckCircle2 size={17} style={{ flexShrink: 0 }} />
              <span>{doneMsg}</span>
            </div>
          )}

          <div>
            <label htmlFor="reset-pass" style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: 6, color: 'var(--text-secondary)' }}>
              New Password
            </label>
            <div style={{ position: 'relative' }}>
              <Lock size={17} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                id="reset-pass"
                type={showPassword ? 'text' : 'password'}
                required
                className="input-field"
                placeholder="At least 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ paddingLeft: 38, paddingRight: 42 }}
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((prev) => !prev)}
                style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', padding: 4, color: 'var(--text-muted)' }}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="reset-confirm" style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: 6, color: 'var(--text-secondary)' }}>
              Confirm New Password
            </label>
            <div style={{ position: 'relative' }}>
              <Lock size={17} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                id="reset-confirm"
                type={showPassword ? 'text' : 'password'}
                required
                className="input-field"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                style={{ paddingLeft: 38 }}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" disabled={submitting || !isConfigured}>
            <Save size={16} />
            {submitting ? 'Updating Password...' : 'Update Password'}
          </button>
        </form>
      )}
    </AuthLayout>
  );
}
