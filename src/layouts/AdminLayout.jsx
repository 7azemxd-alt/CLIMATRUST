import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Globe,
  ShieldAlert,
  Waves,
  Flame,
  Activity,
  CloudLightning,
  ThermometerSun,
  Wind,
  Mountain,
  BrainCircuit,
  Gauge,
  Siren,
  BarChart3,
  History,
  Database,
  Server,
  FileText,
  Settings,
  Users,
  Newspaper,
  LineChart,
  LogOut,
  Menu,
  X,
  CloudSun,
} from 'lucide-react';
import BrandMark from '../components/common/BrandMark';
import ThemeSelector from '../components/common/ThemeSelector';
import { useAuth } from '../hooks/useAuth';

const SIDEBAR_GROUPS = [
  {
    label: 'Command Center',
    items: [
      { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
      { to: '/admin/map', label: 'Global Intelligence Map', icon: Globe },
      { to: '/admin/hazards', label: 'Hazard Monitoring', icon: ShieldAlert },
    ],
  },
  {
    label: 'Hazard Domains',
    items: [
      { to: '/admin/floods', label: 'Flood Monitoring', icon: Waves },
      { to: '/admin/wildfires', label: 'Wildfire Monitoring', icon: Flame },
      { to: '/admin/earthquakes', label: 'Earthquake Monitoring', icon: Activity },
      { to: '/admin/extreme-weather', label: 'Extreme Weather', icon: CloudLightning },
      { to: '/admin/heatwaves', label: 'Heatwaves', icon: ThermometerSun },
      { to: '/admin/storms', label: 'Storms & Cyclones', icon: Wind },
      { to: '/admin/volcanoes', label: 'Volcanic Activity', icon: Mountain },
    ],
  },
  {
    label: 'Intelligence & Risk',
    items: [
      { to: '/admin/ai', label: 'AI Intelligence Center', icon: BrainCircuit },
      { to: '/admin/risk-assessment', label: 'Risk Assessment', icon: Gauge },
      { to: '/admin/early-warning', label: 'Early Warning Center', icon: Siren, badge: '3' },
      { to: '/admin/analytics', label: 'Environmental Analytics', icon: BarChart3 },
      { to: '/admin/historical', label: 'Historical Data', icon: History },
    ],
  },
  {
    label: 'Governance & Platform',
    items: [
      { to: '/admin/users', label: 'User Management', icon: Users },
      { to: '/admin/news-oversight', label: 'News Oversight', icon: Newspaper },
      { to: '/admin/visitor-analytics', label: 'Visitor Analytics', icon: LineChart },
    ],
  },
  {
    label: 'Data & Operations',
    items: [
      { to: '/admin/datasets', label: 'Datasets & Metadata', icon: Database },
      { to: '/admin/data-sources', label: 'Data Sources', icon: Server },
      { to: '/admin/reports', label: 'Reports', icon: FileText },
      { to: '/admin/settings', label: 'Settings', icon: Settings },
    ],
  },
];

export default function AdminLayout({ children }) {
  const { adminUser, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="admin-sidebar-header">
          <Link to="/" className="admin-logo">
            <BrandMark size={32} />
            <div>
              <div className="admin-logo-text">CLIMATRUST</div>
              <div className="admin-logo-sub">Admin Portal</div>
            </div>
          </Link>
          <button
            type="button"
            className="a-btn mobile-menu-btn"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={16} />
          </button>
        </div>

        <nav className="admin-nav-scroll" aria-label="Admin navigation">
          {SIDEBAR_GROUPS.map((group) => (
            <div key={group.label}>
              <div className="admin-nav-group-label">{group.label}</div>
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
                  >
                    <span className="admin-nav-item-left">
                      <Icon size={16} />
                      <span>{item.label}</span>
                    </span>
                    {item.badge && <span className="admin-nav-badge">{item.badge}</span>}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <div style={{ fontWeight: 700 }}>{adminUser?.name}</div>
          <div style={{ color: 'var(--ct-text-muted)', fontSize: 11 }}>
            {adminUser?.institutionName || 'Institutional Administrator'}
          </div>
          <button type="button" onClick={handleLogout} className="a-btn a-btn--danger" style={{ justifyContent: 'center', marginTop: 4 }}>
            <LogOut size={14} />
            <span>Sign Out (Demo)</span>
          </button>
        </div>
      </aside>

      <div className="admin-workspace">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="a-btn mobile-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={16} />
            </button>
            <span className="data-badge data-badge--live">
              <span className="pulse-dot" />
              <span>Telemetry Active</span>
            </span>
            <span className="data-badge data-badge--demo">
              Institutional Admin (Demo)
            </span>
          </div>

          <div className="admin-topbar-right">
            <ThemeSelector compact />
            <Link to="/visitor" className="a-btn">
              <CloudSun size={14} />
              <span>Visitor Mode</span>
            </Link>
            <Link to="/news" className="a-btn">
              <Newspaper size={14} />
              <span>News Desk</span>
            </Link>
          </div>
        </header>

        <main className="admin-content">{children}</main>
      </div>
    </div>
  );
}
