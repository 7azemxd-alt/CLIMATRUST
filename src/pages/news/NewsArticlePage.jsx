import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Clock, Building2 } from 'lucide-react';
import NewsLayout from '../../layouts/NewsLayout';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import { NEWS_ARTICLES } from '../../data/newsData';

export default function NewsArticlePage() {
  const { id } = useParams();
  const article = NEWS_ARTICLES.find((a) => a.id === id);

  if (!article) {
    return (
      <NewsLayout>
        <div className="news-article-detail" style={{ textAlign: 'center' }}>
          <h1>Article Not Found</h1>
          <p style={{ color: '#57534e' }}>The requested environmental dispatch could not be located.</p>
          <Link to="/news" style={{ color: '#0f4c81', fontWeight: 700 }}>
            ← Return to News &amp; Insights Home
          </Link>
        </div>
      </NewsLayout>
    );
  }

  const related = NEWS_ARTICLES.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <NewsLayout>
      <div style={{ maxWidth: 860, margin: '0 auto 16px' }}>
        <Link to="/news" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600, color: '#0f4c81' }}>
          <ArrowLeft size={16} />
          <span>Back to CLIMATRUST Dispatch</span>
        </Link>
      </div>

      <article className="news-article-detail">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <span className="news-kicker" style={{ marginBottom: 0 }}>{article.category}</span>
          <DataSourceBadge isLive={false} label="Attributed Editorial Dispatch" />
        </div>

        <h1>{article.title}</h1>
        <p className="news-summary" style={{ fontSize: 18, color: '#44403c' }}>{article.summary}</p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 18,
            padding: '14px 0',
            marginBottom: 22,
            borderTop: '1px solid #e5e0d8',
            borderBottom: '1px solid #e5e0d8',
            fontSize: 13.5,
            color: '#57534e',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Building2 size={15} />
            <strong>{article.publisher}</strong>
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
        </div>

        <div style={{ borderRadius: 4, overflow: 'hidden', marginBottom: 26 }}>
          <img src={article.image} alt={article.title} style={{ width: '100%', maxHeight: 410, objectFit: 'cover', display: 'block' }} />
        </div>

        <div className="news-article-content">
          {article.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div
          style={{
            marginTop: 28,
            padding: 18,
            background: '#faf9f6',
            border: '1px solid #e5e0d8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div>
            <div style={{ fontSize: 12, textTransform: 'uppercase', color: '#78716c', fontWeight: 700 }}>
              Referenced Scientific Agency
            </div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>{article.sourceName}</div>
          </div>
          <a
            href={article.sourceUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '9px 16px',
              background: '#1c1917',
              color: '#ffffff',
              borderRadius: 4,
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            <span>Visit Official Source</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </article>

      <section style={{ maxWidth: 860, margin: '36px auto 0' }}>
        <h2 className="news-section-heading" style={{ fontSize: 22 }}>
          <span>Related Environmental Stories</span>
        </h2>
        <div className="news-cards-grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
          {related.map((rel) => (
            <article key={rel.id} className="news-article-card">
              <div className="news-card-img" style={{ height: 140 }}>
                <img src={rel.image} alt={rel.title} />
              </div>
              <div className="news-card-body">
                <div className="news-kicker">{rel.category}</div>
                <h3 className="news-card-title" style={{ fontSize: 16 }}>
                  <Link to={`/news/article/${rel.id}`}>{rel.title}</Link>
                </h3>
                <Link to={`/news/article/${rel.id}`} style={{ fontSize: 12.5, fontWeight: 700, color: '#0f4c81' }}>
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
