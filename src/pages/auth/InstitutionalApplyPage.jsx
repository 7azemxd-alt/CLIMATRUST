import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  FileSearch,
  AlertTriangle,
  XCircle,
  ShieldCheck,
  Feather,
  Search,
} from 'lucide-react';
import BrandMark from '../../components/common/BrandMark';
import ThemeSelector from '../../components/common/ThemeSelector';
import { useAuth } from '../../hooks/useAuth';
import { INSTITUTION_TYPES } from '../../services/authService';

function StatusBadge({ status }) {
  const map = {
    'Pending Review': { cls: 'sev-warning', icon: Clock },
    'Under Review': { cls: 'sev-info', icon: FileSearch },
    Approved: { cls: 'sev-normal', icon: CheckCircle2 },
    Rejected: { cls: 'sev-critical', icon: XCircle },
    'Additional Information Required': { cls: 'sev-warning', icon: AlertTriangle },
  };
  const cfg = map[status] || map['Pending Review'];
  const Icon = cfg.icon;
  return (
    <span className={`sev-pill ${cfg.cls}`}>
      <Icon size={12} />
      <span>{status}</span>
    </span>
  );
}

export default function InstitutionalApplyPage() {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') === 'publisher' ? 'publisher' : 'admin';

  const { applications, submitApplication } = useAuth();
  const [tab, setTab] = useState('apply'); // 'apply' | 'status'
  const [submittedApp, setSubmittedApp] = useState(null);
  const [lookupQuery, setLookupQuery] = useState('');

  const [form, setForm] = useState({
    requestedRole: initialRole,
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    institutionName: '',
    institutionType: INSTITUTION_TYPES[0],
    website: '',
    country: '',
    department: '',
    reason: '',
  });
  const [error, setError] = useState('');

  const handleChange = (key, val) => {
    setForm((prev) => ({ ...prev, [key]: val }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!form.fullName.trim() || !form.email.trim() || form.password.length < 6 || !form.institutionName.trim() || !form.reason.trim()) {
      setError('Please complete all required fields (password minimum 6 characters).');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Password and Confirm Password do not match.');
      return;
    }
    const created = submitApplication(form);
    setSubmittedApp(created);
  };

  const matchingApps = lookupQuery.trim()
    ? applications.filter(
        (a) =>
          a.id.toLowerCase().includes(lookupQuery.toLowerCase()) ||
          a.email.toLowerCase().includes(lookupQuery.toLowerCase()) ||
          a.institutionName.toLowerCase().includes(lookupQuery.toLowerCase())
      )
    : applications;

  return (
    <div className="admin-login-page">
      <div className="admin-login-card admin-login-card--wide">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
          <Link to="/" className="a-btn">
            <ArrowLeft size={14} />
            <span>Back to Home</span>
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ThemeSelector compact />
            <Link to="/admin/login" className="a-btn a-btn--cyan">
              Approved Account Sign In
            </Link>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
          <BrandMark size={40} />
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, margin: 0 }}>
              Institutional Access &amp; Verification Request
            </h1>
            <div style={{ fontSize: 13, color: 'var(--ct-text-muted)' }}>
              Controlled onboarding for Institutional Administrators and Environmental News Publishers
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
          <button
            type="button"
            className={`a-btn ${tab === 'apply' ? 'a-btn--primary' : ''}`}
            onClick={() => setTab('apply')}
          >
            Submit Access Request
          </button>
          <button
            type="button"
            className={`a-btn ${tab === 'status' ? 'a-btn--primary' : ''}`}
            onClick={() => setTab('status')}
          >
            Check Application Status ({applications.length})
          </button>
        </div>

        {tab === 'apply' && submittedApp && (
          <div style={{ padding: 24, borderRadius: 14, background: 'var(--ct-surface-soft)', border: '1px solid var(--ct-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <CheckCircle2 size={24} color="var(--ct-accent)" />
                <h2 style={{ margin: 0, fontSize: 20 }}>Application Submitted for Verification</h2>
              </div>
              <StatusBadge status={submittedApp.status} />
            </div>

            <p style={{ fontSize: 14, lineHeight: 1.65, color: 'var(--ct-text-secondary)' }}>
              Thank you, <strong>{submittedApp.fullName}</strong>. Your request for{' '}
              <strong>
                {submittedApp.requestedRole === 'admin' ? 'Institutional Administrator' : 'News Publisher'}
              </strong>{' '}
              privileges at <strong>{submittedApp.institutionName}</strong> has been recorded under tracking ID{' '}
              <code style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{submittedApp.id}</code>.
            </p>

            <div style={{ padding: 14, borderRadius: 10, background: 'var(--ct-surface)', border: '1px solid var(--ct-border)', fontSize: 13, color: 'var(--ct-text-muted)', marginBottom: 16 }}>
              <strong>Security Notice:</strong> Restricted administrative dashboards and publishing tools remain locked
              until an authorized administrator reviews and approves your institutional affiliation.
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button type="button" className="a-btn a-btn--cyan" onClick={() => setTab('status')}>
                Track Application Status
              </button>
              <button
                type="button"
                className="a-btn"
                onClick={() => {
                  setSubmittedApp(null);
                  setForm({ ...form, fullName: '', email: '', password: '', reason: '' });
                }}
              >
                Submit Another Request
              </button>
            </div>
          </div>
        )}

        {tab === 'apply' && !submittedApp && (
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 18 }}>
              <button
                type="button"
                onClick={() => handleChange('requestedRole', 'admin')}
                style={{
                  padding: 14,
                  borderRadius: 12,
                  textAlign: 'left',
                  cursor: 'pointer',
                  border: `1.5px solid ${form.requestedRole === 'admin' ? 'var(--ct-accent)' : 'var(--ct-border)'}`,
                  background: form.requestedRole === 'admin' ? 'var(--ct-surface-soft)' : 'var(--ct-bg-elevated)',
                  color: 'var(--ct-text)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 4 }}>
                  <ShieldCheck size={17} color="var(--ct-accent)" />
                  <span>Institutional Administrator</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--ct-text-muted)' }}>
                  Full hazard intelligence, datasets, AI analytics, user &amp; news oversight.
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleChange('requestedRole', 'publisher')}
                style={{
                  padding: 14,
                  borderRadius: 12,
                  textAlign: 'left',
                  cursor: 'pointer',
                  border: `1.5px solid ${form.requestedRole === 'publisher' ? 'var(--ct-teal)' : 'var(--ct-border)'}`,
                  background: form.requestedRole === 'publisher' ? 'var(--ct-surface-soft)' : 'var(--ct-bg-elevated)',
                  color: 'var(--ct-text)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 4 }}>
                  <Feather size={17} color="var(--ct-teal)" />
                  <span>News Publisher</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--ct-text-muted)' }}>
                  Create, edit, submit environmental articles, and track article readership.
                </div>
              </button>
            </div>

            {form.requestedRole === 'publisher' && (
              <div
                style={{
                  padding: '11px 14px',
                  borderRadius: 10,
                  background: 'var(--ct-surface-soft)',
                  border: '1px solid var(--ct-accent)',
                  fontSize: 13,
                  color: 'var(--ct-text-secondary)',
                  marginBottom: 14,
                  lineHeight: 1.5,
                }}
              >
                <strong>News Publisher Access Notice:</strong> You are requesting editorial permissions specifically to
                create, manage, and submit stories for the <strong>Environmental News</strong> section on CLIMATRUST.
                Publisher accounts do not grant administrative command center privileges.
              </div>
            )}

            {error && (
              <div style={{ padding: 11, borderRadius: 9, background: 'rgba(220,38,38,0.14)', color: '#ef4444', fontSize: 13, marginBottom: 14 }}>
                {error}
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 12 }}>
              <div className="admin-login-field">
                <label>Full Name *</label>
                <input className="a-input" required value={form.fullName} onChange={(e) => handleChange('fullName', e.target.value)} placeholder="Dr. Nadia Mansour" />
              </div>
              <div className="admin-login-field">
                <label>Professional Email *</label>
                <input className="a-input" type="email" required value={form.email} onChange={(e) => handleChange('email', e.target.value)} placeholder="name@institution.org" />
              </div>
              <div className="admin-login-field">
                <label>Password (min 6 chars) *</label>
                <input className="a-input" type="password" required value={form.password} onChange={(e) => handleChange('password', e.target.value)} placeholder="••••••••" />
              </div>
              <div className="admin-login-field">
                <label>Confirm Password *</label>
                <input className="a-input" type="password" required value={form.confirmPassword} onChange={(e) => handleChange('confirmPassword', e.target.value)} placeholder="••••••••" />
              </div>
              <div className="admin-login-field">
                <label>Institution / Organization Name *</label>
                <input className="a-input" required value={form.institutionName} onChange={(e) => handleChange('institutionName', e.target.value)} placeholder="National Earth Observatory" />
              </div>
              <div className="admin-login-field">
                <label>Institution / Organization Type *</label>
                <select className="a-select" value={form.institutionType} onChange={(e) => handleChange('institutionType', e.target.value)}>
                  {INSTITUTION_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="admin-login-field">
                <label>Official Website *</label>
                <input className="a-input" type="url" required value={form.website} onChange={(e) => handleChange('website', e.target.value)} placeholder="https://institution.org" />
              </div>
              <div className="admin-login-field">
                <label>Country *</label>
                <input className="a-input" required value={form.country} onChange={(e) => handleChange('country', e.target.value)} placeholder="Egypt" />
              </div>
              <div className="admin-login-field">
                <label>{form.requestedRole === 'publisher' ? 'Professional Position *' : 'Department or Position *'}</label>
                <input className="a-input" required value={form.department} onChange={(e) => handleChange('department', e.target.value)} placeholder="Climate Monitoring Lead" />
              </div>
            </div>

            <div className="admin-login-field">
              <label>
                {form.requestedRole === 'publisher'
                  ? 'Reason for Requesting Publishing Privileges *'
                  : 'Reason for Requesting Institutional Access *'}
              </label>
              <textarea
                className="a-input"
                rows={3}
                required
                value={form.reason}
                onChange={(e) => handleChange('reason', e.target.value)}
                placeholder="Describe your institutional mandate, hazard research focus, or environmental reporting scope..."
              />
            </div>

            <button type="submit" className="a-btn a-btn--primary" style={{ width: '100%', justifyContent: 'center', padding: '12px 16px', fontSize: 14 }}>
              Submit Institutional Application for Review
            </button>
          </form>
        )}

        {tab === 'status' && (
          <div>
            <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <Search size={15} style={{ position: 'absolute', left: 11, top: 10, color: 'var(--ct-text-muted)' }} />
                <input
                  type="text"
                  className="a-input"
                  style={{ width: '100%', paddingLeft: 34 }}
                  placeholder="Lookup by Tracking ID, email, or institution..."
                  value={lookupQuery}
                  onChange={(e) => setLookupQuery(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gap: 12, maxHeight: 380, overflowY: 'auto' }}>
              {matchingApps.map((app) => (
                <div
                  key={app.id}
                  style={{
                    padding: 15,
                    borderRadius: 12,
                    background: 'var(--ct-bg-elevated)',
                    border: '1px solid var(--ct-border)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
                    <div>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--ct-accent)', fontWeight: 700 }}>
                        {app.id}
                      </span>{' '}
                      · <strong>{app.fullName}</strong> ({app.requestedRole === 'admin' ? 'Administrator' : 'News Publisher'})
                    </div>
                    <StatusBadge status={app.status} />
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--ct-text-secondary)', marginBottom: 4 }}>
                    {app.institutionName} · {app.institutionType} · {app.country}
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--ct-text-muted)' }}>
                    <strong>Review Status Note:</strong> {app.reviewNote}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
