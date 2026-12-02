import React from 'react';
import { Link } from 'react-router-dom';
import { Newspaper, Home, ShieldCheck } from 'lucide-react';
import BrandMark from '../components/common/BrandMark';

export default function VisitorLayout({ children, headerExtra }) {
  return (
    <div className="visitor-shell">
      <header className="visitor-header">
        <div className="visitor-header-inner">
          <Link to="/" className="visitor-brand">
            <BrandMark size={30} />
            <span>CLIMATRUST</span>
            <span className="visitor-brand-tag">Visitor Mode</span>
          </Link>

          <div className="visitor-header-actions">
            {headerExtra}
            <Link to="/news" className="v-btn v-btn--soft">
              <Newspaper size={15} />
              <span>Environmental News</span>
            </Link>
            <Link to="/admin/login" className="v-btn">
              <ShieldCheck size={15} />
              <span>Admin</span>
            </Link>
            <Link to="/" className="v-btn" title="Back to Landing Screen">
              <Home size={15} />
              <span>Home</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="visitor-main">{children}</main>

      <footer className="visitor-footer">
        CLIMATRUST Visitor Mode · Simple local weather &amp; environmental awareness · Approximate regional coordinates only — your exact location is never shown.
      </footer>
    </div>
  );
}
