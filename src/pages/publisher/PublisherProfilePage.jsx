import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserCircle2, Upload, CheckCircle2, LogOut, Lock } from 'lucide-react';
import PublisherLayout from '../../layouts/PublisherLayout';
import { useAuth } from '../../hooks/useAuth';

export default function PublisherProfilePage() {
  const { user, institutionalUsers, updateUserAccount, logout } = useAuth();
  const navigate = useNavigate();

  const record = institutionalUsers.find((u) => u.id === user?.id) || user || {};
  const [fullName, setFullName] = useState(record.fullName || user?.name || '');
  const [department, setDepartment] = useState(record.department || '');
  const [country, setCountry] = useState(record.country || '');
  const [website, setWebsite] = useState(record.website || '');
  const [avatar, setAvatar] = useState(record.avatar || user?.avatar || '');
  const [saved, setSaved] = useState(false);

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setAvatar(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!user?.id) return;
    updateUserAccount(user.id, {
      fullName: fullName.trim(),
      department: department.trim(),
      country: country.trim(),
      website: website.trim(),
      avatar,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleSignOut = () => {
    logout();
    navigate('/admin/login?role=publisher');
  };

  return (
    <PublisherLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Profile &amp; Account Settings</h1>
          <p className="admin-page-sub">
            Manage your permitted editorial profile information. Role and approval permissions are controlled by Administrators.
          </p>
        </div>
        <button type="button" className="a-btn a-btn--danger" onClick={handleSignOut}>
          <LogOut size={15} />
          <span>Sign Out</span>
        </button>
      </div>

      <div className="admin-grid-equal">
        <form className="admin-panel" onSubmit={handleSave} style={{ marginBottom: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: '50%',
                background: 'var(--ct-surface-soft)',
                display: 'grid',
                placeItems: 'center',
                overflow: 'hidden',
                border: '2px solid var(--ct-accent)',
                flexShrink: 0,
              }}
            >
              {avatar ? (
                <img src={avatar} alt={fullName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <UserCircle2 size={36} color="var(--ct-accent)" />
              )}
            </div>

            <div>
              <div style={{ fontWeight: 700, fontSize: 17 }}>{fullName || user?.name}</div>
              <div style={{ fontSize: 12.5, color: 'var(--ct-text-muted)', marginBottom: 6 }}>
                {record.email || user?.email}
              </div>
              <label className="a-btn" style={{ cursor: 'pointer', padding: '5px 10px', fontSize: 12 }}>
                <Upload size={13} />
                <span>Update Profile Photo</span>
                <input type="file" accept="image/*" onChange={handleAvatarUpload} style={{ display: 'none' }} />
              </label>
            </div>
          </div>

          <div className="admin-login-field">
            <label>Publisher Name</label>
            <input className="a-input" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
          </div>

          <div className="admin-login-field">
            <label>Professional Position / Department</label>
            <input className="a-input" value={department} onChange={(e) => setDepartment(e.target.value)} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div className="admin-login-field">
              <label>Country</label>
              <input className="a-input" value={country} onChange={(e) => setCountry(e.target.value)} />
            </div>
            <div className="admin-login-field">
              <label>Official Organization Website</label>
              <input className="a-input" type="url" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 6 }}>
            <button type="submit" className="a-btn a-btn--primary">Save Profile Changes</button>
            {saved && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--ct-accent-support)', fontSize: 13, fontWeight: 600 }}>
                <CheckCircle2 size={15} /> Saved locally
              </span>
            )}
          </div>
        </form>

        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">
              <Lock size={16} color="var(--ct-accent)" />
              <span>Registration &amp; Role Verification (Read-Only)</span>
            </h2>
          </div>

          <div style={{ display: 'grid', gap: 12 }}>
            <div style={{ padding: 12, borderRadius: 10, background: 'var(--ct-bg-elevated)', border: '1px solid var(--ct-border)' }}>
              <div style={{ fontSize: 11.5, color: 'var(--ct-text-muted)' }}>Professional Email</div>
              <div style={{ fontWeight: 700, marginTop: 2 }}>{record.email || user?.email}</div>
            </div>
            <div style={{ padding: 12, borderRadius: 10, background: 'var(--ct-bg-elevated)', border: '1px solid var(--ct-border)' }}>
              <div style={{ fontSize: 11.5, color: 'var(--ct-text-muted)' }}>Institution / Organization</div>
              <div style={{ fontWeight: 700, marginTop: 2 }}>
                {record.institutionName || user?.institutionName} ({record.institutionType || 'Verified Organization'})
              </div>
            </div>
            <div style={{ padding: 12, borderRadius: 10, background: 'var(--ct-bg-elevated)', border: '1px solid var(--ct-border)' }}>
              <div style={{ fontSize: 11.5, color: 'var(--ct-text-muted)' }}>Assigned Platform Role</div>
              <div style={{ fontWeight: 700, marginTop: 2, color: 'var(--ct-accent)' }}>
                News Publisher (Environmental News Desk Only)
              </div>
            </div>
            <div style={{ padding: 12, borderRadius: 10, background: 'var(--ct-bg-elevated)', border: '1px solid var(--ct-border)' }}>
              <div style={{ fontSize: 11.5, color: 'var(--ct-text-muted)' }}>Account Status &amp; Approval Date</div>
              <div style={{ fontWeight: 700, marginTop: 2 }}>
                {record.status || 'Active'} · Approved{' '}
                {record.approvedAt ? new Date(record.approvedAt).toLocaleDateString() : 'Verified'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PublisherLayout>
  );
}
