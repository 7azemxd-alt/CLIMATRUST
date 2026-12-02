import React from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  ShieldAlert,
  Newspaper,
  CloudSun,
  MapPin,
  BrainCircuit,
  Database,
  ArrowRight,
  Radio,
  Globe2,
  CheckCircle2,
} from 'lucide-react';
import BrandMark from '../components/common/BrandMark';

export default function LandingPage() {
  return (
    <div className="landing-page">
      <div className="landing-stars" />
      <div className="landing-stars-2" />
      <div className="orbit-ring" />
      <div className="earth-backdrop">
        <div className="earth-continents" />
      </div>

      <header className="landing-header">
        <div className="landing-brand">
          <BrandMark size={38} />
          <div>
            <div className="landing-brand-name">CLIMATRUST</div>
            <div className="landing-brand-sub">Global Earth Intelligence</div>
          </div>
        </div>

        <nav className="landing-nav" aria-label="Primary entry navigation">
          <Link to="/news" className="landing-nav-link">
            <Newspaper size={15} />
            <span>News &amp; Insights</span>
          </Link>
          <Link to="/visitor" className="landing-nav-link">
            <CloudSun size={15} />
            <span>Visitor Mode</span>
          </Link>
          <Link to="/admin/login" className="landing-nav-link">
            <ShieldAlert size={15} />
            <span>Admin Portal</span>
          </Link>
        </nav>
      </header>

      <main className="landing-main">
        <div className="landing-eyebrow">
          <Globe2 size={14} />
          <span>Multi-Hazard Early Warning &amp; Planetary Monitoring</span>
        </div>

        <h1 className="landing-title">CLIMATRUST</h1>
        <p className="landing-tagline">
          &ldquo;Understand Our Planet. Predict the Risks. Protect Our Future.&rdquo;
        </p>
        <p className="landing-description">
          Connecting open meteorological feeds, real-time seismic telemetry, environmental journalism, and
          advanced multi-hazard analytics in one unified Earth intelligence platform.
        </p>

        <section className="landing-cards" aria-label="Choose platform mode">
          <div className="portal-card portal-card--visitor">
            <div>
              <div className="portal-card-top">
                <div className="portal-icon portal-icon--visitor">
                  <Compass size={26} />
                </div>
                <span className="portal-pill">Public Experience</span>
              </div>

              <div style={{ marginTop: 18 }}>
                <h2>VISITOR MODE</h2>
                <p>
                  A calm, human-friendly environmental companion built for everyday life, travel, and local awareness.
                </p>
                <ul className="portal-features">
                  <li>
                    <CheckCircle2 size={16} color="#38bdf8" />
                    <span>Simple local weather &amp; air quality summaries</span>
                  </li>
                  <li>
                    <CheckCircle2 size={16} color="#38bdf8" />
                    <span>Privacy-first regional map &amp; location search</span>
                  </li>
                  <li>
                    <CheckCircle2 size={16} color="#38bdf8" />
                    <span>Clear local alerts &amp; environmental news access</span>
                  </li>
                </ul>
              </div>
            </div>

            <Link to="/visitor" className="portal-cta portal-cta--visitor">
              <span>Enter Visitor Mode</span>
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="portal-card portal-card--admin">
            <div>
              <div className="portal-card-top">
                <div className="portal-icon portal-icon--admin">
                  <ShieldAlert size={26} />
                </div>
                <span className="portal-pill">Operations &amp; Research</span>
              </div>

              <div style={{ marginTop: 18 }}>
                <h2>ADMIN PORTAL</h2>
                <p>
                  High-precision command center for hazard analysts, disaster coordinators, and Earth researchers.
                </p>
                <ul className="portal-features">
                  <li>
                    <BrainCircuit size={16} color="#22d3ee" />
                    <span>Complete 7-hazard monitoring &amp; global intelligence map</span>
                  </li>
                  <li>
                    <Database size={16} color="#22d3ee" />
                    <span>AI risk assessment center &amp; anomaly telemetry</span>
                  </li>
                  <li>
                    <MapPin size={16} color="#22d3ee" />
                    <span>Live USGS, Open-Meteo, NASA EONET &amp; dataset catalog</span>
                  </li>
                </ul>
              </div>
            </div>

            <Link to="/admin/login" className="portal-cta portal-cta--admin">
              <span>Admin Login</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>

        <section className="landing-news-strip" aria-label="Public News and Insights">
          <div className="landing-news-strip-info">
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: 'rgba(250, 249, 246, 0.12)',
                display: 'grid',
                placeItems: 'center',
                color: '#fde68a',
                flexShrink: 0,
              }}
            >
              <Newspaper size={22} />
            </div>
            <div>
              <h3>CLIMATRUST News &amp; Insights — Open Public Edition</h3>
              <p>
                Read verified environmental dispatches, 7-day hazard timelines, and official meteorological outlooks without login.
              </p>
            </div>
          </div>

          <Link to="/news" className="landing-news-btn">
            <span>Open News &amp; Insights</span>
            <ArrowRight size={15} />
          </Link>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="landing-telemetry">
          <span>
            <Radio size={14} color="#34d399" />
            Public Feeds: Open-Meteo · USGS Earthquakes · NASA EONET
          </span>
          <span>Frontend-Only Architecture · Demonstration &amp; Live Open Data Clearly Labeled</span>
        </div>
        <div>© {new Date().getFullYear()} CLIMATRUST Earth Intelligence</div>
      </footer>
    </div>
  );
}
