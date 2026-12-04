import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  FileCheck2,
  FileEdit,
  Clock,
  Eye,
  Plus,
  ArrowRight,
} from 'lucide-react';
import PublisherLayout from '../../layouts/PublisherLayout';
import ArticleComposer from '../../components/publisher/ArticleComposer';
import ArticleTable from '../../components/publisher/ArticleTable';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import { useNewsStore } from '../../hooks/useNewsStore';
import { useAuth } from '../../hooks/useAuth';

export default function PublisherOverviewPage() {
  const { articles, upsertArticle, updateArticleStatus, deleteArticle } = useNewsStore();
  const { user } = useAuth();
  const [composerKey, setComposerKey] = useState(0);
  const [expandedMode, setExpandedMode] = useState(null);

  // Strict ownership: Publisher sees and manages only their own articles
  const myArticles = articles.filter(
    (a) => (a.authorEmail || '').toLowerCase() === (user?.email || '').toLowerCase()
  );

  const published = myArticles.filter((a) => a.status === 'Published');
  const drafts = myArticles.filter((a) => a.status === 'Draft');
  const pending = myArticles.filter(
    (a) => a.status === 'Pending Review' || a.status === 'Under Review'
  );
  const totalViews = myArticles.reduce((sum, a) => sum + (a.views || 0), 0);

  return (
    <PublisherLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">News Desk</h1>
          <p className="admin-page-sub">
            Create, manage, and publish environmental stories that inform the world.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <DataSourceBadge isLive={false} label="Demo Editorial Store" />
          <button
            type="button"
            className="a-btn a-btn--primary"
            onClick={() => {
              setExpandedMode('article');
              setComposerKey((k) => k + 1);
            }}
          >
            <Plus size={16} />
            <span>+ Create Article</span>
          </button>
        </div>
      </div>

      {/* Compact Publisher Statistics */}
      <section className="admin-kpi-grid">
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Total Articles</span><FileText size={16} color="var(--ct-accent)" /></div>
          <div className="admin-kpi-val">{myArticles.length}</div>
          <div className="admin-kpi-foot">Owned by {user?.name}</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Published</span><FileCheck2 size={16} color="var(--ct-accent-support)" /></div>
          <div className="admin-kpi-val">{published.length}</div>
          <div className="admin-kpi-foot">Live on Environmental News</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Drafts</span><FileEdit size={16} color="var(--ct-accent)" /></div>
          <div className="admin-kpi-val">{drafts.length}</div>
          <div className="admin-kpi-foot">Private unpublished drafts</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Pending Review</span><Clock size={16} color="#E5A63B" /></div>
          <div className="admin-kpi-val" style={{ color: '#E5A63B' }}>{pending.length}</div>
          <div className="admin-kpi-foot">Awaiting Admin moderation</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Total Article Views</span><Eye size={16} color="var(--ct-accent)" /></div>
          <div className="admin-kpi-val">{totalViews.toLocaleString()}</div>
          <div className="admin-kpi-foot">Across your published stories</div>
        </div>
      </section>

      {/* Primary Area 1: LinkedIn / Facebook-Style Composer */}
      <ArticleComposer
        key={composerKey}
        user={user}
        defaultExpandedMode={expandedMode}
        onSaveArticle={(payload) => upsertArticle(payload)}
      />

      {/* Primary Area 2: Article Management */}
      <section className="admin-panel">
        <div className="admin-panel-head">
          <h2 className="admin-panel-title">Recent Articles &amp; Submissions</h2>
          <Link to="/publisher/my-articles" className="a-btn">
            <span>Manage All ({myArticles.length})</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <ArticleTable
          articles={myArticles.slice(0, 6)}
          editBasePath="/publisher/edit"
          onSubmitForReview={(id) => updateArticleStatus(id, 'Pending Review', '')}
          onArchive={(id) => updateArticleStatus(id, 'Archived')}
          onDelete={(id) => deleteArticle(id)}
          emptyMessage="You haven't created any environmental stories yet. Use the composer above to start!"
        />
      </section>
    </PublisherLayout>
  );
}
