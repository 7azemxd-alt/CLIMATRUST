import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Files,
  FileEdit,
  Globe2,
  UserCircle2,
  LogOut,
  X,
} from 'lucide-react';
import BrandMark from '../common/BrandMark';

const NAV_LINKS = [
  { to: '/publisher/news-desk', label: 'News Desk', icon: LayoutDashboard, end: true },
  { to: '/publisher/my-articles', label: 'My Articles', icon: Files },
  { to: '/publisher/drafts', label: 'Drafts', icon: FileEdit },
  { to: '/publisher/published', label: 'Published Articles', icon: Globe2 },
  { to: '/publisher/profile', label: 'Profile / Account Settings', icon: UserCircle2 },
];

export default function PublisherSidebar({ user, open, onClose, onLogout }) {
  return (
    <aside className={`admin-sidebar ${open ? 'open' : ''}`}>
      <div className="admin-sidebar-header">
        <div className="admin-logo">
          <BrandMark size={34} />
          <div>
            <div className="admin-logo-text" style={{ fontSize: 13.5 }}>CLIMATRUST</div>
            <div className="admin-logo-sub">NEWS PUBLISHER</div>
          </div>
        </div>
        <button type="button" className="a-btn mobile-menu-btn" onClick={onClose} aria-label="Close navigation">
          <X size={16} />
        </button>
      </div>

      <nav className="admin-nav-scroll" aria-label="Publisher Navigation">
        <div className="admin-nav-group-label">Editorial Portal</div>
        {NAV_LINKS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
            >
              <span className="admin-nav-item-left">
                <Icon size={16} />
                <span>{item.label}</span>
              </span>
            </NavLink>
          );
        })}
      </nav>

      <div className="admin-sidebar-footer">
        <div style={{ fontWeight: 700 }}>{user?.name}</div>
        <div style={{ fontSize: 11.5, color: 'var(--ct-text-muted)' }}>
          {user?.institutionName || 'Verified Publishing Organization'}
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="a-btn a-btn--danger"
          style={{ justifyContent: 'center', marginTop: 6 }}
        >
          <LogOut size={14} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
