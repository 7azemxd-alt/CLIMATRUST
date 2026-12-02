import React, { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ShieldAlert, Lock, Mail, ArrowRight, Info, ArrowLeft } from 'lucide-react';
import BrandMark from '../../components/common/BrandMark';
import { useAuth } from '../../hooks/useAuth';

export default function AdminLoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('analyst@climatrust.demo');
  const [password, setPassword] = useState('climatrust-demo');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);

  if (isAuthenticated) {
    const dest = location.state?.from || '/admin';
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
    const dest = location.state?.from || '/admin';
    navigate(dest, { replace: true });
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: '#9cb2d3' }}>
            <ArrowLeft size={14} />
            <span>Back to Entry</span>
          </Link>
          <span className="data-badge data-badge--demo">Demo Auth Flow</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
          <BrandMark size={38} />
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 21, margin: 0, letterSpacing: '0.06em' }}>
              CLIMATRUST ADMIN
            </h1>
            <div style={{ fontSize: 12, color: '#38bdf8' }}>Earth Intelligence Operations Portal</div>
          </div>
        </div>

        <div
          style={{
            padding: '10px 12px',
            borderRadius: 10,
            background: 'rgba(6, 182, 212, 0.1)',
            border: '1px solid rgba(6, 182, 212, 0.3)',
            fontSize: 12,
            color: '#bae6fd',
            lineHeight: 1.5,
            marginBottom: 20,
            display: 'flex',
            gap: 8,
          }}
        >
          <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>
            <strong>Frontend Demonstration Login:</strong> This portal uses a local mock session for UI demonstration.
            No backend authentication server is connected.
          </span>
        </div>

        {error && (
          <div
            style={{
              padding: '10px 12px',
              borderRadius: 8,
              background: 'rgba(239, 68, 68, 0.16)',
              border: '1px solid rgba(239, 68, 68, 0.45)',
              color: '#fca5a5',
              fontSize: 13,
              marginBottom: 16,
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="admin-login-field">
            <label htmlFor="admin-email">Operator Email</label>
            <div style={{ position: 'relative' }}>
              <Mail size={15} style={{ position: 'absolute', left: 12, top: 11, color: '#64748b' }} />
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
            <label htmlFor="admin-password">Access Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={15} style={{ position: 'absolute', left: 12, top: 11, color: '#64748b' }} />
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
              color: '#9cb2d3',
              marginBottom: 20,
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
              style={{ border: 'none', background: 'transparent', color: '#38bdf8', cursor: 'pointer', fontSize: 12.5 }}
            >
              Forgot password?
            </button>
          </div>

          {forgotOpen && (
            <div
              style={{
                padding: 12,
                borderRadius: 10,
                background: '#101a2e',
                border: '1px solid #2a3f66',
                marginBottom: 16,
                fontSize: 12.5,
                color: '#cbd5e1',
              }}
            >
              {forgotSent ? (
                <span>Demo reset simulated. Use default credentials: analyst@climatrust.demo / climatrust-demo</span>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <span>Simulate password recovery for {email || 'demo account'}?</span>
                  <button type="button" className="a-btn a-btn--cyan" onClick={() => setForgotSent(true)}>
                    Reset Demo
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
            <ShieldAlert size={16} />
            <span>Enter Admin Portal (Demo)</span>
            <ArrowRight size={15} />
          </button>
        </form>
      </div>
    </div>
  );
}
