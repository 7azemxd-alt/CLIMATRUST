import React from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export default function ProtectedAdminRoute({ children, allowedRoles = ['admin'] }) {
  const { isAuthenticated, role } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  if (!allowedRoles.includes(role)) {
    return (
      <div className="admin-login-page">
        <div className="admin-login-card" style={{ textAlign: 'center' }}>
          <ShieldAlert size={36} color="#E5A63B" style={{ marginBottom: 12 }} />
          <h2 style={{ margin: '0 0 8px' }}>Role Access Restricted</h2>
          <p style={{ color: 'var(--ct-text-muted)', fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>
            Your active session role (<strong>{role}</strong>) does not have permission to view this portal section.
            Institutional Administrators have full command access; News Publishers have news-specific privileges only.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
            <Link to={role === 'publisher' ? '/publisher/news-desk' : '/'} className="a-btn a-btn--primary">
              <ArrowLeft size={15} />
              <span>Return to My Dashboard</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return children;
}
