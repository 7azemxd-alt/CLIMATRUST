import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Newspaper, CheckCircle2, XCircle, Eye, ShieldOff, ShieldCheck } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import { useNewsStore, ARTICLE_WORKFLOW_STATES } from '../../hooks/useNewsStore';
import { useAuth } from '../../hooks/useAuth';

export default function NewsOversightPage() {
  const { articles, updateArticleStatus } = useNewsStore();
  const { institutionalUsers, updateUserAccount } = useAuth();
  const [statusFilter, setStatusFilter] = useState('All');
  const [feedbackDrafts, setFeedbackDrafts] = useState({});

  const filtered = useMemo(() => {
    if (statusFilter === 'All') return articles;
    return articles.filter((a) => a.status === statusFilter);
  }, [articles, statusFilter]);

  const publishers = institutionalUsers.filter((u) => u.role === 'publisher');

  const handleModerate = (art, nextStatus) => {
    const note = feedbackDrafts[art.id] || '';
    if (nextStatus === 'Rejected' && !note.trim()) {
      const promptNote = window.prompt('Enter rejection feedback for the publisher:', 'Please attach official agency citation before publication.');
      if (promptNote === null) return;
      updateArticleStatus(art.id, 'Rejected', promptNote);
      return;
    }
    updateArticleStatus(art.id, nextStatus, note);
  };

  const badgeCls = (s) => {
    if (s === 'Published' || s === 'Approved') return 'sev-normal';
    if (s === 'Rejected') return 'sev-critical';
    if (s === 'Scheduled' || s === 'Archived') return 'sev-info';
    return 'sev-warning';
  };

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">News Management Oversight</h1>
          <p className="admin-page-sub">
            Review submitted publisher articles, approve &amp; publish stories to the public News Desk, and manage publisher permissions.
          </p>
        </div>
        <DataSourceBadge isLive={false} label="Synced with Public News Desk" />
      </div>

      <div className="admin-filter-bar">
        {['All', ...ARTICLE_WORKFLOW_STATES].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`a-btn ${statusFilter === st ? 'a-btn--cyan' : ''}`}
          >
            {st}
          </button>
        ))}
      </div>

      <div className="admin-panel">
        <div className="admin-panel-head">
          <h2 className="admin-panel-title">
            <Newspaper size={17} color="var(--ct-accent)" />
            <span>Article Moderation Queue ({filtered.length})</span>
          </h2>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Article</th>
                <th>Category &amp; Author</th>
                <th>Status</th>
                <th>Editorial Feedback</th>
                <th>Moderation Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((art) => (
                <tr key={art.id}>
                  <td style={{ maxWidth: 320 }}>
                    <div style={{ fontWeight: 700 }}>{art.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--ct-text-muted)' }}>{art.summary}</div>
                  </td>
                  <td>
                    <span className="sev-pill sev-info">{art.category}</span>
                    <div style={{ fontSize: 12, marginTop: 4 }}>{art.authorName || art.publisher}</div>
                  </td>
                  <td><span className={`sev-pill ${badgeCls(art.status)}`}>{art.status}</span></td>
                  <td style={{ minWidth: 200 }}>
                    <input
                      type="text"
                      className="a-input"
                      style={{ width: '100%', padding: '5px 8px', fontSize: 12 }}
                      placeholder={art.feedback || 'Optional moderation note...'}
                      value={feedbackDrafts[art.id] ?? ''}
                      onChange={(e) => setFeedbackDrafts((prev) => ({ ...prev, [art.id]: e.target.value }))}
                    />
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                      {art.status !== 'Approved' && art.status !== 'Published' && (
                        <button type="button" className="a-btn" style={{ padding: '4px 8px', fontSize: 11.5 }} onClick={() => handleModerate(art, 'Approved')}>
                          Approve
                        </button>
                      )}
                      {art.status !== 'Published' && (
                        <button type="button" className="a-btn a-btn--cyan" style={{ padding: '4px 8px', fontSize: 11.5 }} onClick={() => handleModerate(art, 'Published')}>
                          <CheckCircle2 size={12} /> Approve &amp; Publish
                        </button>
                      )}
                      {art.status !== 'Rejected' && (
                        <button type="button" className="a-btn a-btn--danger" style={{ padding: '4px 8px', fontSize: 11.5 }} onClick={() => handleModerate(art, 'Rejected')}>
                          <XCircle size={12} /> Reject
                        </button>
                      )}
                      {art.status === 'Published' && (
                        <Link to={`/news/article/${art.id}`} className="a-btn" style={{ padding: '4px 8px', fontSize: 11.5 }}>
                          <Eye size={12} /> Live
                        </Link>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Publisher Permissions */}
      <div className="admin-panel">
        <div className="admin-panel-head">
          <h2 className="admin-panel-title">Publisher Permissions ({publishers.length})</h2>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Publisher</th>
                <th>Organization</th>
                <th>Country</th>
                <th>Status</th>
                <th>Permission Control</th>
              </tr>
            </thead>
            <tbody>
              {publishers.map((p) => (
                <tr key={p.id}>
                  <td style={{ fontWeight: 700 }}>{p.fullName} <span style={{ fontWeight: 400, color: 'var(--ct-text-muted)', fontSize: 12 }}>({p.email})</span></td>
                  <td>{p.institutionName}</td>
                  <td>{p.country}</td>
                  <td><span className={`sev-pill ${p.status === 'Active' ? 'sev-normal' : 'sev-critical'}`}>{p.status}</span></td>
                  <td>
                    <button
                      type="button"
                      className={`a-btn ${p.status === 'Active' ? 'a-btn--danger' : 'a-btn--cyan'}`}
                      style={{ padding: '5px 10px' }}
                      onClick={() => updateUserAccount(p.id, { status: p.status === 'Active' ? 'Suspended' : 'Active' })}
                    >
                      {p.status === 'Active' ? <><ShieldOff size={13} /> Revoke Publishing</> : <><ShieldCheck size={13} /> Restore Publishing</>}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
