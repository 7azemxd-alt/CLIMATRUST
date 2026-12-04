import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import PublisherLayout from '../../layouts/PublisherLayout';
import ArticleComposer from '../../components/publisher/ArticleComposer';
import { useNewsStore } from '../../hooks/useNewsStore';
import { useAuth } from '../../hooks/useAuth';

export default function PublisherEditorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { articles, upsertArticle } = useNewsStore();
  const { user } = useAuth();

  const existing = id ? articles.find((a) => a.id === id) : null;
  const isNotOwner =
    existing &&
    (existing.authorEmail || '').toLowerCase() !== (user?.email || '').toLowerCase();

  if (id && !existing) {
    return (
      <PublisherLayout>
        <div className="admin-panel" style={{ textAlign: 'center', padding: 40 }}>
          <h2>Article Not Found</h2>
          <button type="button" className="a-btn a-btn--cyan" onClick={() => navigate('/publisher/my-articles')}>
            Return to My Articles
          </button>
        </div>
      </PublisherLayout>
    );
  }

  if (isNotOwner) {
    return (
      <PublisherLayout>
        <div className="admin-panel" style={{ textAlign: 'center', padding: 40 }}>
          <ShieldAlert size={34} color="#E5A63B" style={{ marginBottom: 10 }} />
          <h2>Ownership Permission Required</h2>
          <p style={{ color: 'var(--ct-text-muted)' }}>
            Publishers may only edit or delete their own articles and drafts.
          </p>
          <button type="button" className="a-btn a-btn--cyan" onClick={() => navigate('/publisher/my-articles')}>
            Back to My Articles
          </button>
        </div>
      </PublisherLayout>
    );
  }

  return (
    <PublisherLayout>
      <div className="admin-page-head">
        <div>
          <button type="button" className="a-btn" onClick={() => navigate('/publisher/my-articles')} style={{ marginBottom: 10 }}>
            <ArrowLeft size={14} />
            <span>Back to My Articles</span>
          </button>
          <h1 className="admin-page-title">{existing ? 'Edit Article' : 'Write Environmental Article'}</h1>
          <p className="admin-page-sub">
            Spacious editorial composer with rich-text formatting, media attachments, references, and live preview.
          </p>
        </div>
      </div>

      <ArticleComposer
        user={user}
        existingArticle={existing}
        defaultExpandedMode="article"
        onSaveArticle={(payload) => {
          upsertArticle(payload);
          navigate('/publisher/my-articles');
        }}
        onCancelEdit={() => navigate('/publisher/my-articles')}
      />
    </PublisherLayout>
  );
}
