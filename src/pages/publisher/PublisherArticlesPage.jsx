import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PenSquare, Send, Edit3, Trash2, AlertCircle } from 'lucide-react';
import PublisherLayout from '../../layouts/PublisherLayout';
import { useNewsStore } from '../../hooks/useNewsStore';

const STATUS_TABS = ['All', 'Draft', 'Submitted for Review', 'Under Review', 'Approved', 'Published', 'Rejected'];

export default function PublisherArticlesPage() {
  const { articles, updateArticleStatus, deleteArticle } = useNewsStore();
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      if (statusFilter !== 'All' && a.status !== statusFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return a.title.toLowerCase().includes(q) || a.category.toLowerCase().includes(q);
      }
      return true;
    });
  }, [articles, statusFilter, search]);

  const badgeClass = (status) => {
    if (status === 'Published' || status === 'Approved') return 'sev-normal';
    if (status === 'Rejected') return 'sev-critical';
    if (status === 'Under Review') return 'sev-info';
    return 'sev-warning';
  };

  return (
    <PublisherLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Article Management</h1>
          <p className="admin-page-sub">
            Edit drafts, revise rejected submissions, and submit articles to the editorial moderation queue.
          </p>
        </div>
        <Link to="/publisher/editor" className="a-btn a-btn--primary">
          <PenSquare size={15} />
          <span>New Article</span>
        </Link>
      </div>

      <div className="admin-filter-bar">
        <input
          type="text"
          className="a-input"
          placeholder="Search title or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {STATUS_TABS.map((st) => (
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
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title &amp; Feedback</th>
                <th>Category</th>
                <th>Status</th>
                <th>Views</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => (
                <tr key={a.id}>
                  <td style={{ maxWidth: 380 }}>
                    <div style={{ fontWeight: 700 }}>{a.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--ct-text-muted)', marginTop: 2 }}>{a.summary}</div>
                    {a.feedback && (
                      <div style={{ marginTop: 6, padding: '6px 9px', borderRadius: 6, background: 'rgba(220,38,38,0.12)', color: '#ef4444', fontSize: 12, display: 'flex', gap: 6, alignItems: 'center' }}>
                        <AlertCircle size={13} style={{ flexShrink: 0 }} />
                        <span>Moderator Note: {a.feedback}</span>
                      </div>
                    )}
                  </td>
                  <td><span className="sev-pill sev-info">{a.category}</span></td>
                  <td><span className={`sev-pill ${badgeClass(a.status)}`}>{a.status}</span></td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{(a.views || 0).toLocaleString()}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {(a.status === 'Draft' || a.status === 'Rejected') && (
                        <>
                          <Link to={`/publisher/editor/${a.id}`} className="a-btn" style={{ padding: '5px 9px' }}>
                            <Edit3 size={13} />
                            <span>Edit</span>
                          </Link>
                          <button
                            type="button"
                            className="a-btn a-btn--cyan"
                            style={{ padding: '5px 9px' }}
                            onClick={() => updateArticleStatus(a.id, 'Submitted for Review', '')}
                          >
                            <Send size={13} />
                            <span>Submit</span>
                          </button>
                        </>
                      )}
                      {a.status === 'Published' && (
                        <Link to={`/news/article/${a.id}`} className="a-btn a-btn--cyan" style={{ padding: '5px 9px' }}>
                          View Live
                        </Link>
                      )}
                      {a.status === 'Draft' && (
                        <button
                          type="button"
                          className="a-btn a-btn--danger"
                          style={{ padding: '5px 9px' }}
                          onClick={() => deleteArticle(a.id)}
                          title="Delete draft"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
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
