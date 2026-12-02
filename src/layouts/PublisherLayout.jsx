import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  PenSquare,
  BarChart2,
  Newspaper,
  CloudSun,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import BrandMark from '../components/common/BrandMark';
import ThemeSelector from '../components/common/ThemeSelector';
import { useAuth } from '../hooks/useAuth';

const PUBLISHER_NAV = [
  { to: '/publisher', label: 'News Overview', icon: LayoutDashboard, end: true },
  { to: '/publisher/articles', label: 'Article Management', icon: FileText },
  { to: '/publisher/editor', label: 'Create Article', icon: PenSquare },
  { to: '/publisher/analytics', label: 'Publisher Analytics', icon: BarChart2 },
];

export default function PublisherLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar ${open ? 'open' : ''}`}>
        <div className="admin-sidebar-header">
          <Link to="/" className="admin-logo">
            <BrandMark size={32} />
            <div>
              <div className="admin-logo-text">CLIMATRUST</div>
              <div className="admin-logo-sub">News Publisher</div>
            </div>
          </Link>
          <button type="button" className="a-btn mobile-menu-btn" onClick={() => setOpen(false)}>
            <X size={16} />
          </button>
        </div>

        <nav className="admin-nav-scroll" aria-label="Publisher navigation">
          <div className="admin-nav-group-label">Editorial Studio</div>
          {PUBLISHER_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
              >
                <span className="admin-nav-item-left">
                  <Icon size={16} />
                  <span>{item.label}</span>
                </span>
              </NavLink>
            );
          })}

          <div className="admin-nav-group-label">Public Views</div>
          <Link to="/news" className="admin-nav-item">
            <span className="admin-nav-item-left">
              <Newspaper size={16} />
              <span>Public News Desk</span>
            </span>
          </Link>
          <Link to="/visitor" className="admin-nav-item">
            <span className="admin-nav-item-left">
              <CloudSun size={16} />
              <span>Public Environmental Map</span>
            </span>
          </Link>
        </nav>

        <div className="admin-sidebar-footer">
          <div style={{ fontWeight: 700 }}>{user?.name}</div>
          <div style={{ fontSize: 11, color: 'var(--ct-text-muted)' }}>
            {user?.institutionName || 'News Publisher'}
          </div>
          <button type="button" onClick={handleLogout} className="a-btn a-btn--danger" style={{ justifyContent: 'center', marginTop: 4 }}>
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <div className="admin-workspace">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button type="button" className="a-btn mobile-menu-btn" onClick={() => setOpen(true)}>
              <Menu size={16} />
            </button>
            <span className="data-badge data-badge--info">News Publisher Role</span>
            <span className="data-badge data-badge--demo">News-Only Permissions</span>
          </div>

          <div className="admin-topbar-right">
            <ThemeSelector compact />
            <Link to="/news" className="a-btn">
              <Newspaper size={14} />
              <span>View News Desk</span>
            </Link>
          </div>
        </header>

        <main className="admin-content">{children}</main>
      </div>
    </div>
  );
}
