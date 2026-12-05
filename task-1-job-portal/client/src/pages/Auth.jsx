import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../api/axios';

export default function Auth({ mode = 'login' }) {
  const isRegister = mode === 'register';
  const { login, register, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || '/jobs';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTo, { replace: true });
    }
  }, [isAuthenticated, navigate, redirectTo]);

  const validateForm = () => {
    const next = {};
    if (isRegister && name.trim().length < 2) {
      next.name = 'Please enter at least 2 characters.';
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      if (isRegister) {
        const res = await register(name.trim(), email.trim(), password);
        toast.success(res.message || 'Welcome aboard!');
      } else {
        const res = await login(email.trim(), password);
        toast.success(res.message || 'Welcome back!');
      }
      navigate(redirectTo, { replace: true });
    } catch (err) {
      toast.error(getErrorMessage(err, 'Authentication failed.'));
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = (demoEmail) => {
    setEmail(demoEmail);
    setPassword('Password123!');
    setErrors({});
  };

  return (
    <div style={{ maxWidth: '440px', margin: '1.5rem auto' }}>
      <div className="card">
        <h1 style={{ fontSize: '1.75rem', marginBottom: '0.35rem' }}>
          {isRegister ? 'Create your account' : 'Welcome back'}
        </h1>
        <p className="muted" style={{ marginBottom: '1.5rem', fontSize: '0.95rem' }}>
          {isRegister
            ? 'Join to apply for roles and keep track of your applications.'
            : 'Sign in to continue your job search.'}
        </p>

        <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {isRegister && (
            <div className="field">
              <label htmlFor="auth-name" className="label">
                Full name
              </label>
              <input
                id="auth-name"
                type="text"
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                autoComplete="name"
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>
          )}

          <div className="field">
            <label htmlFor="auth-email" className="label">
              Email address
            </label>
            <input
              id="auth-email"
              type="email"
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="field">
            <label htmlFor="auth-password" className="label">
              Password
            </label>
            <input
              id="auth-password"
              type="password"
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              autoComplete={isRegister ? 'new-password' : 'current-password'}
            />
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>

          <button type="submit" className="btn btn-primary" disabled={submitting} style={{ marginTop: '0.35rem' }}>
            {submitting
              ? 'One moment...'
              : isRegister
                ? 'Create account'
                : 'Sign in'}
          </button>
        </form>

        <p className="muted" style={{ marginTop: '1.25rem', fontSize: '0.92rem', textAlign: 'center' }}>
          {isRegister ? (
            <>
              Already have an account?{' '}
              <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 500 }}>
                Sign in
              </Link>
            </>
          ) : (
            <>
              New here?{' '}
              <Link to="/register" style={{ color: 'var(--accent)', fontWeight: 500 }}>
                Create an account
              </Link>
            </>
          )}
        </p>
      </div>

      {!isRegister && (
        <div
          className="card"
          style={{
            marginTop: '1rem',
            background: 'var(--surface-subtle)',
            padding: '1rem 1.25rem',
            fontSize: '0.88rem',
          }}
        >
          <p style={{ fontWeight: 600, marginBottom: '0.45rem' }}>Demo accounts</p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => fillDemo('alex@kindred.jobs')}
            >
              Use Demo User
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => fillDemo('admin@kindred.jobs')}
            >
              Use Demo Admin
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
