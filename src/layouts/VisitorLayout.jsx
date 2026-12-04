import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Newspaper, Home, ShieldCheck, Menu, X, Map, Flame, BarChart2, Info } from 'lucide-react';
import BrandMark from '../components/common/BrandMark';
import ThemeSelector from '../components/common/ThemeSelector';
import { useAuth } from '../hooks/useAuth';

export default function VisitorLayout({ children, headerExtra }) {
  const { isAuthenticated, role } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: '/visitor', label: 'My Region', icon: Home, end: true },
    { to: '/map', label: 'Live Map', icon: Map },
    { to: '/hazards', label: 'Hazards', icon: Flame },
    { to: '/insights', label: 'Regional Insights', icon: BarChart2 },
    { to: '/news', label: 'News', icon: Newspaper },
    { to: '/about', label: 'About CLIMATRUST', icon: Info },
  ];

  return (
    <div className="visitor-shell ct-topo-bg">
      <header className="visitor-header">
        <div className="visitor-header-inner">
          <Link to="/" className="visitor-brand">
            <BrandMark size={32} />
            <span>CLIMATRUST</span>
            <span className="visitor-brand-tag">Arab Region</span>
          </Link>

          <nav style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }} aria-label="General navigation">
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => `v-btn ${isActive ? 'v-btn--primary' : ''}`}
                  style={{ padding: '7px 11px', fontSize: 12.5 }}
                >
                  <Icon size={14} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="visitor-header-actions">
            <ThemeSelector compact />
            {headerExtra}
            <Link
              to={isAuthenticated ? (role === 'publisher' ? '/publisher/news-desk' : '/admin') : '/admin/login'}
              className="v-btn"
              style={{ padding: '7px 12px', fontSize: 12.5 }}
            >
              <ShieldCheck size={14} />
              <span>{isAuthenticated ? (role === 'publisher' ? 'News Desk' : 'Admin Portal') : 'Sign In'}</span>
            </Link>
            <button
              type="button"
              className="v-btn mobile-menu-btn"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <X size={15} /> : <Menu size={15} />}
            </button>
          </div>
        </div>
      </header>

      <main className="visitor-main">{children}</main>

      <footer className="visitor-footer">
        CLIMATRUST — Understanding Our Environment. Protecting Our Region. · Dedicated to the 22 Arab League Member Countries.
      </footer>
    </div>
  );
}
