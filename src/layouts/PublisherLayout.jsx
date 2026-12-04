import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PublisherSidebar from '../components/publisher/PublisherSidebar';
import PublisherHeader from '../components/publisher/PublisherHeader';
import { useAuth } from '../hooks/useAuth';
import { useNewsStore } from '../hooks/useNewsStore';

export default function PublisherLayout({ children }) {
  const { user, logout } = useAuth();
  const { articles } = useNewsStore();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const myArticles = articles.filter(
    (a) => !user?.email || (a.authorEmail || '').toLowerCase() === user.email.toLowerCase()
  );

  const handleLogout = () => {
    logout();
    navigate('/admin/login?role=publisher');
  };

  return (
    <div className="admin-shell">
      <PublisherSidebar
        user={user}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      <div className="admin-workspace">
        <PublisherHeader
          user={user}
          myArticles={myArticles}
          onOpenSidebar={() => setSidebarOpen(true)}
          onLogout={handleLogout}
        />
        <main className="admin-content">{children}</main>
      </div>
    </div>
  );
}
