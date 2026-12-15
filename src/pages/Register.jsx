import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff, UserPlus, CheckCircle2, AlertCircle } from 'lucide-react';
import { AuthLayout } from '../components/AuthLayout';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { signUp, isConfigured } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [verificationNotice, setVerificationNotice] = useState('');

  const rules = useMemo(
    () => [
      { label: 'At least 8 characters', ok: password.length >= 8 },
      { label: 'Includes a letter and a number', ok: /[A-Za-z]/.test(password) && /\d/.test(password) },
      { label: 'Passwords match', ok: password.length > 0 && password === confirmPassword }
    ],
    [password, confirmPassword]
  );

  const allValid = fullName.trim().length >= 2 && rules.every((r) => r.ok);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setVerificationNotice('');

    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name (at least 2 characters).');
      return;
    }

    if (!rules[0].ok || !rules[1].ok) {
      setErrorMsg('Password must be at least 8 characters and include both letters and numbers.');
      return;
    }

    if (!rules[2].ok) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    const { data, error } = await signUp({ fullName, email, password });
    setSubmitting(false);

    if (error) {
      setErrorMsg(error.message || 'Could not create account. Please try again.');
      return;
    }

    if (data?.session) {
      navigate('/', { replace: true });
    } else {
      setVerificationNotice(
        `Account created for ${email.trim()}! Please check your inbox and confirm your email address, then log in.`
      );
    }
  };

  return (
    <AuthLayout
      title="Create Hunter Account"
      subtitle="Join Benthunt to save your aptitude XP, streaks, coins, and achievements."
    >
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

        {verificationNotice && (
          <div
            role="status"
            style={{
              padding: '12px 14px',
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(34, 197, 94, 0.14)',
              border: '1px solid rgba(34, 197, 94, 0.38)',
              color: '#86efac',
              fontSize: '0.86rem',
              display: 'flex',
              flexDirection: 'column',
              gap: 8
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
              <CheckCircle2 size={17} />
              Verify Your Email
            </div>
            <span>{verificationNotice}</span>
            <Link to="/login" className="btn btn-sm btn-primary" style={{ alignSelf: 'flex-start' }}>
              Go to Login
            </Link>
          </div>
        )}

        <div>
          <label htmlFor="reg-name" style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: 6, color: 'var(--text-secondary)' }}>
            Full Name
          </label>
          <div style={{ position: 'relative' }}>
            <User size={17} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              id="reg-name"
              type="text"
              autoComplete="name"
              required
              className="input-field"
              placeholder="Aarav Sharma"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              style={{ paddingLeft: 38 }}
            />
          </div>
        </div>

        <div>
          <label htmlFor="reg-email" style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: 6, color: 'var(--text-secondary)' }}>
            Email Address
          </label>
          <div style={{ position: 'relative' }}>
            <Mail size={17} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              id="reg-email"
              type="email"
              autoComplete="email"
              required
              className="input-field"
              placeholder="student@college.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ paddingLeft: 38 }}
            />
          </div>
        </div>

        <div>
          <label htmlFor="reg-password" style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: 6, color: 'var(--text-secondary)' }}>
            Password
          </label>
          <div style={{ position: 'relative' }}>
            <Lock size={17} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              id="reg-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              required
              className="input-field"
              placeholder="Create a strong password"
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
          <label htmlFor="reg-confirm" style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: 6, color: 'var(--text-secondary)' }}>
            Confirm Password
          </label>
          <div style={{ position: 'relative' }}>
            <Lock size={17} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              id="reg-confirm"
              type={showConfirm ? 'text' : 'password'}
              autoComplete="new-password"
              required
              className="input-field"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              style={{ paddingLeft: 38, paddingRight: 42 }}
            />
            <button
              type="button"
              aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
              onClick={() => setShowConfirm((prev) => !prev)}
              style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', padding: 4, color: 'var(--text-muted)' }}
            >
              {showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>

        {/* Password Validation Checklist */}
        <div
          style={{
            padding: '10px 12px',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: 5
          }}
        >
          {rules.map((r) => (
            <div
              key={r.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                fontSize: '0.78rem',
                color: r.ok ? '#4ade80' : 'var(--text-muted)'
              }}
            >
              <CheckCircle2 size={14} color={r.ok ? '#4ade80' : '#475569'} />
              <span>{r.label}</span>
            </div>
          ))}
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={submitting || !isConfigured || !allValid}
          style={{ width: '100%', marginTop: 4 }}
        >
          <UserPlus size={17} />
          {submitting ? 'Creating Account...' : 'Create Account'}
        </button>

        <div style={{ textAlign: 'center', fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 4 }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--accent-secondary-bright)', fontWeight: 700 }}>
            Sign in here
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
}
