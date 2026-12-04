import React from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  ShieldAlert,
  Newspaper,
  CloudSun,
  Feather,
  ArrowRight,
  Radio,
  Globe2,
  CheckCircle2,
  UserPlus,
} from 'lucide-react';
import BrandMark from '../components/common/BrandMark';
import ThemeSelector from '../components/common/ThemeSelector';

export default function LandingPage() {
  return (
    <div className="landing-page">
      <div className="landing-grid-overlay" />

      <header className="landing-header">
        <div className="landing-brand">
          <BrandMark size={40} forceDark />
          <div>
            <div className="landing-brand-name">CLIMATRUST</div>
            <div className="landing-brand-sub">Monitor · Predict · Protect</div>
          </div>
        </div>

        <nav className="landing-nav" aria-label="Primary entry navigation">
          <ThemeSelector onDarkSurface />
          <Link to="/map" className="landing-nav-link">
            <Globe2 size={15} />
            <span>Live Map</span>
          </Link>
          <Link to="/hazards" className="landing-nav-link">
            <Compass size={15} />
            <span>Hazards</span>
          </Link>
          <Link to="/insights" className="landing-nav-link">
            <CloudSun size={15} />
            <span>Regional Insights</span>
          </Link>
          <Link to="/news" className="landing-nav-link">
            <Newspaper size={15} />
            <span>News</span>
          </Link>
          <Link to="/about" className="landing-nav-link">
            <span>About</span>
          </Link>
          <Link to="/admin/login" className="landing-nav-link">
            <ShieldAlert size={15} />
            <span>Portal Sign In</span>
          </Link>
        </nav>
      </header>

      <main className="landing-main">
        <div className="landing-eyebrow">
          <Globe2 size={14} />
          <span>Arab League Earth Intelligence · 22 Monitored Countries</span>
        </div>

        <h1 className="landing-title">CLIMATRUST</h1>
        <p className="landing-tagline">
          &ldquo;Understanding Our Environment. Protecting Our Region.&rdquo;
        </p>
        <p className="landing-description">
          An AI-powered Earth intelligence and 6-hazard early warning platform dedicated exclusively to the Arab world—from
          Morocco and Mauritania to Oman and Qatar.
        </p>

        {/* Three Platform Roles */}
        <section className="landing-cards-3" aria-label="Choose platform role">
          <div className="portal-card">
            <div>
              <div className="portal-card-top">
                <div className="portal-icon">
                  <Compass size={24} />
                </div>
                <span className="portal-pill">Role 1 · Public</span>
              </div>
              <div style={{ marginTop: 16 }}>
                <h2>Visitor Mode</h2>
                <p>
                  Clean, privacy-preserving environmental monitoring for individuals and communities worldwide.
                </p>
                <ul className="portal-features">
                  <li><CheckCircle2 size={15} color="#43A66C" /><span>3 location methods (GPS, Search, Map Pick)</span></li>
                  <li><CheckCircle2 size={15} color="#43A66C" /><span>Live local weather, air quality &amp; alerts</span></li>
                  <li><CheckCircle2 size={15} color="#43A66C" /><span>Full access to published News Desk</span></li>
                </ul>
              </div>
            </div>
            <Link to="/visitor" className="portal-cta portal-cta--primary">
              <span>Enter Visitor Mode</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="portal-card">
            <div>
              <div className="portal-card-top">
                <div className="portal-icon portal-icon--teal">
                  <Feather size={24} />
                </div>
                <span className="portal-pill">Role 2 · Editorial</span>
              </div>
              <div style={{ marginTop: 16 }}>
                <h2>News Publisher</h2>
                <p>
                  Dedicated environmental journalism studio for approved universities, institutes, and science desks.
                </p>
                <ul className="portal-features">
                  <li><CheckCircle2 size={15} color="#5eead4" /><span>Draft, review &amp; editorial approval workflow</span></li>
                  <li><CheckCircle2 size={15} color="#5eead4" /><span>10 environmental &amp; hazard categories</span></li>
                  <li><CheckCircle2 size={15} color="#5eead4" /><span>Privacy-safe regional readership analytics</span></li>
                </ul>
              </div>
            </div>
            <div style={{ display: 'grid', gap: 8 }}>
              <Link to="/admin/login?role=publisher" className="portal-cta portal-cta--teal">
                <span>Publisher Sign In</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/apply?role=publisher" className="portal-cta portal-cta--outline">
                <span>Apply as News Publisher</span>
              </Link>
            </div>
          </div>

          <div className="portal-card">
            <div>
              <div className="portal-card-top">
                <div className="portal-icon portal-icon--amber">
                  <ShieldAlert size={24} />
                </div>
                <span className="portal-pill">Role 3 · Operations</span>
              </div>
              <div style={{ marginTop: 16 }}>
                <h2>Institutional Admin</h2>
                <p>
                  Restricted command center for verified agencies, disaster authorities, and research institutions.
                </p>
                <ul className="portal-features">
                  <li><CheckCircle2 size={15} color="#E5A63B" /><span>6 hazard consoles, AI center &amp; datasets</span></li>
                  <li><CheckCircle2 size={15} color="#E5A63B" /><span>User approval &amp; news moderation oversight</span></li>
                  <li><CheckCircle2 size={15} color="#E5A63B" /><span>Aggregated visitor &amp; regional analytics</span></li>
                </ul>
              </div>
            </div>
            <div style={{ display: 'grid', gap: 8 }}>
              <Link to="/admin/login" className="portal-cta portal-cta--outline">
                <span>Admin Portal Sign In</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/apply?role=admin" className="portal-cta portal-cta--outline">
                <span>Request Institutional Access</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="landing-news-strip" aria-label="Public News Desk">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: 'rgba(220, 239, 227, 0.14)',
                display: 'grid',
                placeItems: 'center',
                color: '#dcefe3',
                flexShrink: 0,
              }}
            >
              <Newspaper size={22} />
            </div>
            <div>
              <h3>CLIMATRUST Environmental News Desk — Public Access</h3>
              <p>
                Read approved climate &amp; hazard briefings, 7-day historical timelines, and official weather outlooks.
              </p>
            </div>
          </div>

          <Link to="/news" className="landing-news-btn">
            <span>Open News Desk</span>
            <ArrowRight size={15} />
          </Link>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="landing-telemetry">
          <span>
            <Radio size={14} color="#43A66C" />
            Regional Feeds: Open-Meteo · USGS Arab Region · NASA EONET · Natural Earth
          </span>
          <span>6 Active Hazards · 22 Arab Countries · Light &amp; Dark Modes</span>
        </div>
        <div>© {new Date().getFullYear()} CLIMATRUST — Understanding Our Environment. Protecting Our Region.</div>
      </footer>
    </div>
  );
}
