import React, { useState } from 'react';
import { Link, NavLink, useNavigate, useSearchParams } from 'react-router-dom';
import { Search, CloudSun, ShieldAlert, Home, Feather } from 'lucide-react';
import BrandMark from '../components/common/BrandMark';
import ThemeSelector from '../components/common/ThemeSelector';
import { useAuth } from '../hooks/useAuth';

const NAV_ITEMS = [
  { to: '/news', label: 'Home', end: true },
  { to: '/news/latest', label: 'Latest News' },
  { to: '/news/category/climate-change', label: 'Climate Change' },
  { to: '/news/category/weather', label: 'Weather' },
  { to: '/news/category/natural-disasters', label: 'Natural Disasters' },
  { to: '/news/category/earth-space', label: 'Earth & Space' },
  { to: '/news/weekly-reports', label: 'Weekly Reports' },
];

export default function NewsLayout({ children }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const { isAuthenticated, role } = useAuth();

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/news/search?q=${encodeURIComponent(q)}` : '/news/search');
  };

  return (
    <div className="news-shell">
      <div className="news-top-bar">
        <div className="news-top-bar-inner">
          <span>
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}{' '}
            · CLIMATRUST Environmental News Desk
          </span>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Home size={13} /> Platform Entry
            </Link>
            <Link to="/visitor" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <CloudSun size={13} /> Visitor Weather
            </Link>
            {isAuthenticated && role === 'publisher' ? (
              <Link to="/publisher" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Feather size={13} /> Publisher Studio
              </Link>
            ) : isAuthenticated && role === 'admin' ? (
              <Link to="/admin" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <ShieldAlert size={13} /> Admin Portal
              </Link>
            ) : (
              <Link to="/admin/login" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <ShieldAlert size={13} /> Portal Sign In
              </Link>
            )}
          </div>
        </div>
      </div>

      <header className="news-masthead">
        <div className="news-masthead-inner">
          <Link to="/news" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <BrandMark size={40} />
            <div>
              <h1 className="news-brand-title">CLIMATRUST Dispatch</h1>
              <div className="news-brand-sub">Verified Environmental &amp; Multi-Hazard Journalism</div>
            </div>
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <ThemeSelector compact />
            <span className="data-badge data-badge--info">
              Approved &amp; Published Stories Only
            </span>
          </div>
        </div>
      </header>

      <nav className="news-nav-strip" aria-label="News categories">
        <div className="news-nav-inner">
          <div className="news-nav-links">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `news-nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <form className="news-search-form" onSubmit={handleSearch}>
            <input
              type="search"
              className="news-search-input"
              placeholder="Search articles, hazards..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search environmental news"
            />
            <button
              type="submit"
              style={{
                padding: '7px 11px',
                borderRadius: 6,
                border: '1px solid var(--ct-accent)',
                background: 'var(--ct-accent)',
                color: '#fff',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 12.5,
                fontWeight: 600,
              }}
            >
              <Search size={14} />
              <span>Search</span>
            </button>
          </form>
        </div>
      </nav>

      <main className="news-main">{children}</main>

      <footer className="news-footer">
        <div className="news-footer-inner">
          <div>
            <strong>CLIMATRUST News Desk</strong> — Independent public environmental reporting &amp; hazard briefings.
          </div>
          <div>
            Displaying approved &amp; published editorial stories alongside live USGS &amp; NASA EONET observations when online.
          </div>
        </div>
      </footer>
    </div>
  );
}
