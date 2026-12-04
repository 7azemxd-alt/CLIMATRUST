import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Edit3, Eye, Send, Trash2, Archive, AlertCircle } from 'lucide-react';
import PublicationStatus from './PublicationStatus';
import ArticlePreview from './ArticlePreview';

export default function ArticleTable({
  articles = [],
  onSubmitForReview,
  onArchive,
  onDelete,
  editBasePath = '/publisher/edit',
  emptyMessage = 'No articles found in this section yet.',
}) {
  const [previewArticle, setPreviewArticle] = useState(null);

  if (articles.length === 0) {
    return (
      <div style={{ padding: 38, textAlign: 'center', color: 'var(--ct-text-muted)' }}>
        {emptyMessage}
      </div>
    );
  }

  const handleDeleteClick = (art) => {
    if (window.confirm(`Are you sure you want to delete "${art.title}"? This action cannot be undone.`)) {
      onDelete(art.id);
    }
  };

  return (
    <>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Article</th>
              <th>Category</th>
              <th>Date Created</th>
              <th>Last Updated</th>
              <th>Status</th>
              <th>Views</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {articles.map((art) => (
              <tr key={art.id}>
                <td style={{ minWidth: 280, maxWidth: 360 }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    {art.image && (
                      <img
                        src={art.image}
                        alt={art.title}
                        style={{ width: 56, height: 42, objectFit: 'cover', borderRadius: 6, flexShrink: 0 }}
                      />
                    )}
                    <div>
                      <div style={{ fontWeight: 700, lineHeight: 1.3 }}>{art.title}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--ct-text-muted)' }}>
                        {art.country || 'Arab Region'}
                      </div>
                    </div>
                  </div>
                  {art.feedback && (
                    <div
                      style={{
                        marginTop: 6,
                        padding: '5px 8px',
                        borderRadius: 6,
                        background: 'rgba(220,38,38,0.12)',
                        color: '#ef4444',
                        fontSize: 11.5,
                        display: 'flex',
                        gap: 5,
                        alignItems: 'center',
                      }}
                    >
                      <AlertCircle size={12} style={{ flexShrink: 0 }} />
                      <span>Moderator Note: {art.feedback}</span>
                    </div>
                  )}
                </td>

                <td><span className="sev-pill sev-info">{art.category}</span></td>

                <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                  {new Date(art.createdAt || art.publishedAt).toLocaleDateString()}
                </td>

                <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                  {new Date(art.updatedAt || art.publishedAt).toLocaleDateString()}
                </td>

                <td><PublicationStatus status={art.status} /></td>

                <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                  {(art.views || 0).toLocaleString()}
                </td>

                <td>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="a-btn"
                      style={{ padding: '5px 9px' }}
                      onClick={() => setPreviewArticle(art)}
                      title="Preview Article"
                    >
                      <Eye size={13} />
                      <span>Preview</span>
                    </button>

                    {(art.status === 'Draft' || art.status === 'Rejected' || art.status === 'Published') && (
                      <Link to={`${editBasePath}/${art.id}`} className="a-btn" style={{ padding: '5px 9px' }}>
                        <Edit3 size={13} />
                        <span>Edit</span>
                      </Link>
                    )}

                    {(art.status === 'Draft' || art.status === 'Rejected') && onSubmitForReview && (
                      <button
                        type="button"
                        className="a-btn a-btn--cyan"
                        style={{ padding: '5px 9px' }}
                        onClick={() => {
                          if (window.confirm(`Submit "${art.title}" for Administrator review?`)) {
                            onSubmitForReview(art.id);
                          }
                        }}
                      >
                        <Send size={13} />
                        <span>Submit</span>
                      </button>
                    )}

                    {art.status === 'Published' && (
                      <>
                        <Link to={`/news/article/${art.id}`} className="a-btn a-btn--cyan" style={{ padding: '5px 9px' }}>
                          View Live
                        </Link>
                        {onArchive && (
                          <button
                            type="button"
                            className="a-btn"
                            style={{ padding: '5px 9px' }}
                            onClick={() => onArchive(art.id)}
                            title="Archive"
                          >
                            <Archive size={13} />
                          </button>
                        )}
                      </>
                    )}

                    {onDelete && (
                      <button
                        type="button"
                        className="a-btn a-btn--danger"
                        style={{ padding: '5px 9px' }}
                        onClick={() => handleDeleteClick(art)}
                        title="Delete Article"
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

      {previewArticle && (
        <ArticlePreview article={previewArticle} onClose={() => setPreviewArticle(null)} />
      )}
    </>
  );
}
