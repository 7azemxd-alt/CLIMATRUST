import React from 'react';
import { Link } from 'react-router-dom';
import { FileCheck2, FileEdit, Clock, XCircle, Eye, PenSquare, ArrowRight } from 'lucide-react';
import PublisherLayout from '../../layouts/PublisherLayout';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import { useNewsStore } from '../../hooks/useNewsStore';

export default function PublisherOverviewPage() {
  const { articles } = useNewsStore();

  const published = articles.filter((a) => a.status === 'Published');
  const drafts = articles.filter((a) => a.status === 'Draft');
  const pending = articles.filter((a) => a.status === 'Submitted for Review' || a.status === 'Under Review');
  const rejected = articles.filter((a) => a.status === 'Rejected');
  const totalViews = articles.reduce((sum, a) => sum + (a.views || 0), 0);

  const mostRead = [...published].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5);

  return (
    <PublisherLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">News Publisher Overview</h1>
          <p className="admin-page-sub">
            Manage environmental reporting drafts, track editorial review stages, and monitor article readership.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <DataSourceBadge isLive={false} label="Demo Editorial Store" />
          <Link to="/publisher/editor" className="a-btn a-btn--primary">
            <PenSquare size={15} />
            <span>Create New Article</span>
          </Link>
        </div>
      </div>

      <section className="admin-kpi-grid">
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Published Articles</span><FileCheck2 size={16} color="var(--ct-accent)" /></div>
          <div className="admin-kpi-val">{published.length}</div>
          <div className="admin-kpi-foot">Live on Public News Desk</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Draft Articles</span><FileEdit size={16} color="var(--ct-teal)" /></div>
          <div className="admin-kpi-val">{drafts.length}</div>
          <div className="admin-kpi-foot">Saved in studio</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Pending Review</span><Clock size={16} color="#E5A63B" /></div>
          <div className="admin-kpi-val" style={{ color: '#E5A63B' }}>{pending.length}</div>
          <div className="admin-kpi-foot">Awaiting admin moderation</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Rejected / Revision</span><XCircle size={16} color="#ef4444" /></div>
          <div className="admin-kpi-val" style={{ color: '#ef4444' }}>{rejected.length}</div>
          <div className="admin-kpi-foot">Includes editorial feedback</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Total Article Views</span><Eye size={16} color="var(--ct-accent)" /></div>
          <div className="admin-kpi-val">{totalViews.toLocaleString()}</div>
          <div className="admin-kpi-foot">Illustrative demo count</div>
        </div>
      </section>

      <div className="admin-panel">
        <div className="admin-panel-head">
          <h2 className="admin-panel-title">Publication Workflow</h2>
          <Link to="/publisher/articles" className="a-btn">
            <span>Manage All Articles</span>
            <ArrowRight size={14} />
          </Link>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', fontSize: 13 }}>
          {['Draft', '→', 'Submitted for Review', '→', 'Under Review', '→', 'Approved', '→', 'Published'].map((step, i) =>
            step === '→' ? (
              <span key={i} style={{ color: 'var(--ct-text-muted)' }}>→</span>
            ) : (
              <span key={step} className="sev-pill sev-normal">{step}</span>
            )
          )}
        </div>
      </div>

      <div className="admin-panel">
        <div className="admin-panel-head">
          <h2 className="admin-panel-title">Most-Read Published Articles (Illustrative Demo)</h2>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Article Title</th>
                <th>Category</th>
                <th>Views</th>
                <th>Published Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {mostRead.map((art) => (
                <tr key={art.id}>
                  <td style={{ fontWeight: 600 }}>{art.title}</td>
                  <td><span className="sev-pill sev-info">{art.category}</span></td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{(art.views || 0).toLocaleString()}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                    {new Date(art.publishedAt).toLocaleDateString()}
                  </td>
                  <td>
                    <Link to={`/news/article/${art.id}`} className="a-btn a-btn--cyan" style={{ padding: '4px 10px' }}>
                      Read Live
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PublisherLayout>
  );
}
