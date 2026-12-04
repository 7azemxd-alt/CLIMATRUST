import React, { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Clock, Building2, MapPin, Eye } from 'lucide-react';
import NewsLayout from '../../layouts/NewsLayout';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import { useNewsStore } from '../../hooks/useNewsStore';

export default function NewsArticlePage() {
  const { id } = useParams();
  const { publishedArticles, incrementArticleView } = useNewsStore();
  const countedRef = useRef('');

  const article = publishedArticles.find((a) => a.id === id);

  useEffect(() => {
    if (article && countedRef.current !== article.id) {
      countedRef.current = article.id;
      incrementArticleView(article.id);
    }
  }, [article, incrementArticleView]);

  if (!article) {
    return (
      <NewsLayout>
        <div className="news-article-detail" style={{ textAlign: 'center' }}>
          <h1>Article Not Available</h1>
          <p style={{ color: 'var(--ct-text-muted)' }}>
            This article either does not exist or has not yet been published to the public News Feed.
          </p>
          <Link to="/news" style={{ color: 'var(--ct-accent)', fontWeight: 700 }}>
            ← Return to News Feed
          </Link>
        </div>
      </NewsLayout>
    );
  }

  const related = publishedArticles.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <NewsLayout>
      <div style={{ maxWidth: 860, margin: '0 auto 16px' }}>
        <Link to="/news" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600, color: 'var(--ct-accent)' }}>
          <ArrowLeft size={16} />
          <span>Back to CLIMATRUST News Feed</span>
        </Link>
      </div>

      <article className="news-article-detail">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <span className="news-kicker" style={{ marginBottom: 0 }}>
            {article.category} {article.country ? `· ${article.country}` : ''}
          </span>
          <DataSourceBadge isLive={false} label="Approved & Published" />
        </div>

        <h1>{article.title}</h1>
        <p className="news-summary" style={{ fontSize: 18 }}>{article.summary}</p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 16,
            padding: '14px 0',
            marginBottom: 22,
            borderTop: '1px solid var(--ct-border)',
            borderBottom: '1px solid var(--ct-border)',
            fontSize: 13.5,
            color: 'var(--ct-text-muted)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Building2 size={15} />
            <strong>{article.publisher}</strong>
            {article.authorName ? ` · By ${article.authorName}` : ''}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <MapPin size={15} />
            {article.country || 'Arab Region'}{article.affectedRegion ? ` (${article.affectedRegion})` : ''}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Clock size={15} />
            {new Date(article.publishedAt).toLocaleDateString('en-US', {
              weekday: 'short',
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}{' '}
            · {article.readTime}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <Eye size={14} /> {article.views || 0} views
          </span>
        </div>

        <div style={{ borderRadius: 8, overflow: 'hidden', marginBottom: 26 }}>
          <img src={article.image} alt={article.title} style={{ width: '100%', maxHeight: 410, objectFit: 'cover', display: 'block' }} />
        </div>

        {article.contentHtml ? (
          <div className="news-article-content" dangerouslySetInnerHTML={{ __html: article.contentHtml }} />
        ) : (
          <div className="news-article-content">
            {article.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        )}

        {article.additionalImages?.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginTop: 22 }}>
            {article.additionalImages.map((img, i) => (
              <figure key={i} style={{ margin: 0 }}>
                <img src={img.url} alt={img.caption || 'Additional media'} style={{ width: '100%', height: 170, objectFit: 'cover', borderRadius: 6 }} />
              </figure>
            ))}
          </div>
        )}

        {article.videoUrl && (
          <div style={{ marginTop: 18 }}>
            <a href={article.videoUrl} target="_blank" rel="noreferrer" className="a-btn a-btn--cyan">
              Watch Attached Video Briefing →
            </a>
          </div>
        )}

        <div
          style={{
            marginTop: 28,
            padding: 18,
            background: 'var(--ct-bg)',
            border: '1px solid var(--ct-border)',
            borderRadius: 8,
            display: 'grid',
            gap: 10,
          }}
        >
          <div style={{ fontSize: 12, textTransform: 'uppercase', color: 'var(--ct-text-muted)', fontWeight: 700 }}>
            Sources &amp; References
          </div>
          {(article.references?.length
            ? article.references
            : [{ label: article.sourceName, url: article.sourceUrl }]
          ).map((ref, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
              <div style={{ fontSize: 15, fontWeight: 600 }}>{ref.label || ref.url}</div>
              {ref.url && (
                <a href={ref.url} target="_blank" rel="noreferrer" className="a-btn a-btn--primary">
                  <span>Visit Official Source</span>
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          ))}
        </div>
      </article>

      <section style={{ maxWidth: 860, margin: '36px auto 0' }}>
        <h2 className="news-section-heading" style={{ fontSize: 22 }}>
          <span>Related Regional Stories</span>
        </h2>
        <div className="news-cards-grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
          {related.map((rel) => (
            <article key={rel.id} className="news-article-card">
              <div className="news-card-img" style={{ height: 140 }}>
                <img src={rel.image} alt={rel.title} />
              </div>
              <div className="news-card-body">
                <div className="news-kicker">{rel.category} · {rel.country}</div>
                <h3 className="news-card-title" style={{ fontSize: 16 }}>
                  <Link to={`/news/article/${rel.id}`}>{rel.title}</Link>
                </h3>
                <Link to={`/news/article/${rel.id}`} style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ct-accent)' }}>
                  Read More →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </NewsLayout>
  );
}
