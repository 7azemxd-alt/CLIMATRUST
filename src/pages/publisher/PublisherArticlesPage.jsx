import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import PublisherLayout from '../../layouts/PublisherLayout';
import ArticleTable from '../../components/publisher/ArticleTable';
import { useNewsStore, ARTICLE_WORKFLOW_STATES } from '../../hooks/useNewsStore';
import { useAuth } from '../../hooks/useAuth';

export default function PublisherArticlesPage({ initialFilter = 'All' }) {
  const { articles, updateArticleStatus, deleteArticle } = useNewsStore();
  const { user } = useAuth();
  const [statusFilter, setStatusFilter] = useState(initialFilter);
  const [search, setSearch] = useState('');

  // Strict ownership check: Publisher manages only their own articles
  const myArticles = useMemo(() => {
    return articles.filter(
      (a) => (a.authorEmail || '').toLowerCase() === (user?.email || '').toLowerCase()
    );
  }, [articles, user]);

  const filtered = useMemo(() => {
    const activeStatus = initialFilter !== 'All' ? initialFilter : statusFilter;
    return myArticles.filter((a) => {
      if (activeStatus !== 'All' && a.status !== activeStatus) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          a.title.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q) ||
          (a.country || '').toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [myArticles, initialFilter, statusFilter, search]);

  const pageTitle =
    initialFilter === 'Draft'
      ? 'Drafts'
      : initialFilter === 'Published'
      ? 'Published Articles'
      : 'My Articles';

  const pageSub =
    initialFilter === 'Draft'
      ? 'Private unpublished drafts belonging to your editorial account.'
      : initialFilter === 'Published'
      ? 'Live approved stories published to the CLIMATRUST Environmental News section.'
      : 'Create, edit, preview, submit for review, archive, or delete your own articles.';

  return (
    <PublisherLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">{pageTitle}</h1>
          <p className="admin-page-sub">{pageSub}</p>
        </div>
        <Link to="/publisher/create" className="a-btn a-btn--primary">
          <Plus size={15} />
          <span>+ Create Article</span>
        </Link>
      </div>

      <div className="admin-filter-bar">
        <input
          type="text"
          className="a-input"
          placeholder="Search your articles..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {initialFilter === 'All' &&
          ['All', ...ARTICLE_WORKFLOW_STATES].map((st) => (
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
        <ArticleTable
          articles={filtered}
          editBasePath="/publisher/edit"
          onSubmitForReview={(id) => updateArticleStatus(id, 'Pending Review', '')}
          onArchive={(id) => updateArticleStatus(id, 'Archived')}
          onDelete={(id) => deleteArticle(id)}
          emptyMessage={`No ${initialFilter === 'All' ? '' : initialFilter.toLowerCase() + ' '}articles found in your account.`}
        />
      </div>
    </PublisherLayout>
  );
}
