import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Menu, UserCircle2, ChevronDown, LogOut, Feather } from 'lucide-react';
import BrandMark from '../common/BrandMark';
import ThemeSelector from '../common/ThemeSelector';
import PublicationStatus from './PublicationStatus';

export default function PublisherHeader({ user, myArticles = [], onOpenSidebar, onLogout }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const updates = myArticles.filter((a) => a.status === 'Rejected' || a.status === 'Pending Review' || a.status === 'Published');
  const alertCount = myArticles.filter((a) => a.status === 'Rejected' || a.status === 'Pending Review').length;

  return (
    <header className="admin-topbar">
      <div className="admin-topbar-left">
        <button
          type="button"
          className="a-btn mobile-menu-btn"
          onClick={onOpenSidebar}
          aria-label="Open publisher navigation"
        >
          <Menu size={16} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <BrandMark size={26} />
          <span className="data-badge data-badge--info">
            <Feather size={11} />
            <span>News Publisher</span>
          </span>
        </div>

        <div style={{ fontSize: 13, color: 'var(--ct-text-secondary)' }}>
          <strong>{user?.name}</strong>
          {user?.institutionName ? ` · ${user.institutionName}` : ''}
        </div>
      </div>

      <div className="admin-topbar-right" style={{ position: 'relative' }}>
        <ThemeSelector compact />

        {/* Notifications Popover */}
        <div style={{ position: 'relative' }}>
          <button
            type="button"
            className="a-btn"
            onClick={() => {
              setNotifOpen((o) => !o);
              setProfileOpen(false);
            }}
            aria-label="Editorial notifications"
          >
            <Bell size={14} />
            <span>{alertCount}</span>
          </button>

          {notifOpen && (
            <div
              className="ct-theme-popover"
              style={{ width: 320, maxHeight: 320, overflowY: 'auto' }}
            >
              <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 8 }}>
                Editorial Notifications ({updates.length})
              </div>
              {updates.length === 0 ? (
                <div style={{ fontSize: 12.5, color: 'var(--ct-text-muted)' }}>No editorial updates yet.</div>
              ) : (
                <div style={{ display: 'grid', gap: 8 }}>
                  {updates.slice(0, 5).map((u) => (
                    <div key={u.id} style={{ padding: 8, borderRadius: 8, background: 'var(--ct-bg-elevated)', border: '1px solid var(--ct-border)', fontSize: 12 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                        <PublicationStatus status={u.status} />
                      </div>
                      <div style={{ fontWeight: 600 }}>{u.title}</div>
                      {u.feedback && <div style={{ color: '#ef4444', marginTop: 3 }}>{u.feedback}</div>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Profile Menu */}
        <div style={{ position: 'relative' }}>
          <button
            type="button"
            className="a-btn"
            onClick={() => {
              setProfileOpen((o) => !o);
              setNotifOpen(false);
            }}
          >
            <UserCircle2 size={15} />
            <span>Account</span>
            <ChevronDown size={13} />
          </button>

          {profileOpen && (
            <div className="ct-theme-popover" style={{ width: 230 }}>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{user?.name}</div>
              <div style={{ fontSize: 11.5, color: 'var(--ct-text-muted)', marginBottom: 10 }}>
                {user?.email}
              </div>
              <div style={{ display: 'grid', gap: 6 }}>
                <Link
                  to="/publisher/profile"
                  className="a-btn"
                  onClick={() => setProfileOpen(false)}
                  style={{ justifyContent: 'flex-start' }}
                >
                  <UserCircle2 size={14} />
                  <span>Profile &amp; Settings</span>
                </Link>
                <button
                  type="button"
                  className="a-btn a-btn--danger"
                  onClick={onLogout}
                  style={{ justifyContent: 'flex-start' }}
                >
                  <LogOut size={14} />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
