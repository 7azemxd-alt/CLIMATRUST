import React, { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ShieldAlert, Lock, Mail, ArrowRight, Info, ArrowLeft, Feather, UserPlus } from 'lucide-react';
import BrandMark from '../../components/common/BrandMark';
import ThemeSelector from '../../components/common/ThemeSelector';
import { useAuth } from '../../hooks/useAuth';

export default function AdminLoginPage() {
  const { isAuthenticated, role, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('analyst@climatrust.demo');
  const [password, setPassword] = useState('climatrust-demo');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);

  if (isAuthenticated) {
    const fallbackDest = role === 'publisher' ? '/publisher' : '/admin';
    const dest = location.state?.from || fallbackDest;
    return <Navigate to={dest} replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const res = login({ email, password, remember });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    const defaultDest = res.session.role === 'publisher' ? '/publisher' : '/admin';
    const dest = location.state?.from || defaultDest;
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
              CLIMATRUST PORTAL
            </h1>
            <div style={{ fontSize: 12, color: 'var(--ct-accent)', fontWeight: 600 }}>
              Approved Institutional Admin &amp; News Publisher Sign In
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
            <strong>Frontend Demonstration Auth:</strong> Select a pre-approved demo role below, or submit a new
            institutional application (approval required before access is granted).
          </span>
        </div>

        {/* Quick-fill Demo Role Switcher */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 16 }}>
          <button
            type="button"
            className={`a-btn ${email === 'analyst@climatrust.demo' ? 'a-btn--cyan' : ''}`}
            onClick={() => {
              setEmail('analyst@climatrust.demo');
              setPassword('climatrust-demo');
              setError('');
            }}
            style={{ justifyContent: 'center' }}
          >
            <ShieldAlert size={14} />
            <span>Demo Admin</span>
          </button>
          <button
            type="button"
            className={`a-btn ${email === 'editor@climatrust.demo' ? 'a-btn--cyan' : ''}`}
            onClick={() => {
              setEmail('editor@climatrust.demo');
              setPassword('climatrust-demo');
              setError('');
            }}
            style={{ justifyContent: 'center' }}
          >
            <Feather size={14} />
            <span>Demo Publisher</span>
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
            <span>Sign In to Approved Portal</span>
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
