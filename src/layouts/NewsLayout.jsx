import React, { useState } from 'react';
import { Link, NavLink, useNavigate, useSearchParams } from 'react-router-dom';
import { Search, CloudSun, ShieldAlert, Home } from 'lucide-react';
import BrandMark from '../components/common/BrandMark';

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
            · International Environmental Edition
          </span>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Home size={13} /> Platform Entry
            </Link>
            <Link to="/visitor" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <CloudSun size={13} /> Local Weather
            </Link>
            <Link to="/admin/login" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <ShieldAlert size={13} /> Admin Portal
            </Link>
          </div>
        </div>
      </div>

      <header className="news-masthead">
        <div className="news-masthead-inner">
          <Link to="/news" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <BrandMark size={40} />
            <div>
              <h1 className="news-brand-title">CLIMATRUST Dispatch</h1>
              <div className="news-brand-sub">Global Climate, Weather &amp; Earth Science Reporting</div>
            </div>
          </Link>

          <span className="data-badge data-badge--info">
            Public Access · Editorial &amp; Live Science Briefings
          </span>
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
                border: '1px solid #1c1917',
                background: '#1c1917',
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
            <strong>CLIMATRUST News &amp; Insights</strong> — Independent public environmental reporting &amp; hazard briefings.
          </div>
          <div>
            Note: Editorial articles represent demonstration reporting attributed to public earth-science agencies; live earthquake/event bulletins pull directly from USGS &amp; NASA EONET when online.
          </div>
        </div>
      </footer>
    </div>
  );
}
