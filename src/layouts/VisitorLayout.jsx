import React from 'react';
import { Link } from 'react-router-dom';
import { Newspaper, Home, ShieldCheck, Feather } from 'lucide-react';
import BrandMark from '../components/common/BrandMark';
import ThemeSelector from '../components/common/ThemeSelector';

export default function VisitorLayout({ children, headerExtra }) {
  return (
    <div className="visitor-shell">
      <header className="visitor-header">
        <div className="visitor-header-inner">
          <Link to="/" className="visitor-brand">
            <BrandMark size={32} />
            <span>CLIMATRUST</span>
            <span className="visitor-brand-tag">Visitor Mode</span>
          </Link>

          <div className="visitor-header-actions">
            <ThemeSelector compact />
            {headerExtra}
            <Link to="/news" className="v-btn v-btn--soft">
              <Newspaper size={15} />
              <span>News Desk</span>
            </Link>
            <Link to="/apply" className="v-btn">
              <Feather size={15} />
              <span>Institutional Access</span>
            </Link>
            <Link to="/admin/login" className="v-btn">
              <ShieldCheck size={15} />
              <span>Portal Sign In</span>
            </Link>
            <Link to="/" className="v-btn" title="Back to Entry">
              <Home size={15} />
              <span>Home</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="visitor-main">{children}</main>

      <footer className="visitor-footer">
        CLIMATRUST · Monitor. Predict. Protect. · Visitor Mode shows approximate regional weather and public alerts only — exact GPS coordinates are never exposed.
      </footer>
    </div>
  );
}
