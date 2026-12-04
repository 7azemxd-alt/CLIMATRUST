import React, { useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ShieldAlert, Lock, Mail, User, ArrowRight, Info, ArrowLeft, Feather, UserPlus } from 'lucide-react';
import BrandMark from '../../components/common/BrandMark';
import ThemeSelector from '../../components/common/ThemeSelector';
import { useAuth } from '../../hooks/useAuth';

export default function AdminLoginPage() {
  const { isAuthenticated, role, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const requestedRole = searchParams.get('role') === 'publisher' ? 'publisher' : 'admin';

  const [loginMode, setLoginMode] = useState(requestedRole);
  const [username, setUsername] = useState(
    requestedRole === 'publisher' ? 'Tariq El-Masry' : 'Dr. Elena Vance'
  );
  const [email, setEmail] = useState(
    requestedRole === 'publisher' ? 'editor@climatrust.demo' : 'analyst@climatrust.demo'
  );
  const [password, setPassword] = useState('climatrust-demo');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);

  useEffect(() => {
    if (requestedRole === 'publisher') {
      setLoginMode('publisher');
      setUsername('Tariq El-Masry');
      setEmail('editor@climatrust.demo');
    }
  }, [requestedRole]);

  if (isAuthenticated) {
    const fallbackDest = role === 'publisher' ? '/publisher/news-desk' : '/admin';
    const dest = location.state?.from || fallbackDest;
    return <Navigate to={dest} replace />;
  }

  const switchRoleMode = (target) => {
    setLoginMode(target);
    setError('');
    if (target === 'publisher') {
      setUsername('Tariq El-Masry');
      setEmail('editor@climatrust.demo');
      setPassword('climatrust-demo');
    } else {
      setUsername('Dr. Elena Vance');
      setEmail('analyst@climatrust.demo');
      setPassword('climatrust-demo');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const res = login({ username, email, password, remember });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    // News Publishers go straight into the dedicated News Desk
    if (res.session.role === 'publisher') {
      navigate('/publisher/news-desk', { replace: true });
      return;
    }
    const dest = location.state?.from || '/admin';
    navigate(dest, { replace: true });
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, gap: 10, flexWrap: 'wrap' }}>
          <Link to="/" className="a-btn" style={{ padding: '6px 11px' }}>
            <ArrowLeft size={14} />
            <span>Back to Entry</span>
          </Link>
          <ThemeSelector compact />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
          <BrandMark size={40} />
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 21, margin: 0, letterSpacing: '0.06em' }}>
              {loginMode === 'publisher' ? 'NEWS PUBLISHER SIGN IN' : 'CLIMATRUST PORTAL'}
            </h1>
            <div style={{ fontSize: 12, color: 'var(--ct-accent)', fontWeight: 600 }}>
              {loginMode === 'publisher'
                ? 'Sign in with your verified credentials to enter the News Desk'
                : 'Approved Institutional Admin & News Publisher Sign In'}
            </div>
          </div>
        </div>

        <div
          style={{
            padding: '10px 12px',
            borderRadius: 10,
            background: 'var(--ct-surface-soft)',
            border: '1px solid var(--ct-border)',
            fontSize: 12,
            color: 'var(--ct-text-secondary)',
            lineHeight: 1.5,
            marginBottom: 16,
            display: 'flex',
            gap: 8,
          }}
        >
          <Info size={16} style={{ flexShrink: 0, marginTop: 2, color: 'var(--ct-accent)' }} />
          <span>
            <strong>Role-Based Sign In:</strong> Both Institutional Administrators and News Publishers sign in with
            username, institutional email, and password. Publishers are redirected straight into the News Desk.
          </span>
        </div>

        {/* Role Selector Tabs */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 16 }}>
          <button
            type="button"
            className={`a-btn ${loginMode === 'admin' ? 'a-btn--cyan' : ''}`}
            onClick={() => switchRoleMode('admin')}
            style={{ justifyContent: 'center' }}
          >
            <ShieldAlert size={14} />
            <span>Institutional Admin</span>
          </button>
          <button
            type="button"
            className={`a-btn ${loginMode === 'publisher' ? 'a-btn--cyan' : ''}`}
            onClick={() => switchRoleMode('publisher')}
            style={{ justifyContent: 'center' }}
          >
            <Feather size={14} />
            <span>News Publisher</span>
          </button>
        </div>

        {error && (
          <div
            style={{
              padding: '10px 12px',
              borderRadius: 8,
              background: 'rgba(220, 38, 38, 0.14)',
              border: '1px solid rgba(220, 38, 38, 0.4)',
              color: '#ef4444',
              fontSize: 13,
              marginBottom: 14,
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="admin-login-field">
            <label htmlFor="login-username">Username / Full Name</label>
            <div style={{ position: 'relative' }}>
              <User size={15} style={{ position: 'absolute', left: 12, top: 11, color: 'var(--ct-text-muted)' }} />
              <input
                id="login-username"
                type="text"
                className="a-input"
                style={{ width: '100%', paddingLeft: 36 }}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Your display name"
                required
              />
            </div>
          </div>

          <div className="admin-login-field">
            <label htmlFor="admin-email">Institutional Email</label>
            <div style={{ position: 'relative' }}>
              <Mail size={15} style={{ position: 'absolute', left: 12, top: 11, color: 'var(--ct-text-muted)' }} />
              <input
                id="admin-email"
                type="email"
                className="a-input"
                style={{ width: '100%', paddingLeft: 36 }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="admin-login-field">
            <label htmlFor="admin-password">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={15} style={{ position: 'absolute', left: 12, top: 11, color: 'var(--ct-text-muted)' }} />
              <input
                id="admin-password"
                type="password"
                className="a-input"
                style={{ width: '100%', paddingLeft: 36 }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: 12.5,
              color: 'var(--ct-text-muted)',
              marginBottom: 18,
            }}
          >
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 7, cursor: 'pointer' }}>
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
              <span>Remember me</span>
            </label>
            <button
              type="button"
              onClick={() => {
                setForgotOpen(!forgotOpen);
                setForgotSent(false);
              }}
              style={{ border: 'none', background: 'transparent', color: 'var(--ct-accent)', cursor: 'pointer', fontSize: 12.5, fontWeight: 600 }}
            >
              Forgot password?
            </button>
          </div>

          {forgotOpen && (
            <div
              style={{
                padding: 12,
                borderRadius: 10,
                background: 'var(--ct-bg-elevated)',
                border: '1px solid var(--ct-border)',
                marginBottom: 16,
                fontSize: 12.5,
              }}
            >
              {forgotSent ? (
                <span>Demo reset simulated. Approved demo accounts: analyst@climatrust.demo (Admin) or editor@climatrust.demo (Publisher).</span>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <span>Simulate password reset for {email || 'account'}?</span>
                  <button type="button" className="a-btn a-btn--cyan" onClick={() => setForgotSent(true)}>
                    Send Reset
                  </button>
                </div>
              )}
            </div>
          )}

          <button
            type="submit"
            className="a-btn a-btn--primary"
            style={{ width: '100%', justifyContent: 'center', padding: '11px 16px', fontSize: 14 }}
          >
            <span>{loginMode === 'publisher' ? 'Sign In & Enter News Desk' : 'Sign In to Admin Portal'}</span>
            <ArrowRight size={15} />
          </button>
        </form>

        <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid var(--ct-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <span style={{ fontSize: 12.5, color: 'var(--ct-text-muted)' }}>Need institutional access?</span>
          <Link to="/apply" className="a-btn a-btn--cyan">
            <UserPlus size={14} />
            <span>Request Access / Check Status</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
