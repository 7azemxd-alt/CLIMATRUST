import React from 'react';
import { X, MapPin, Building2, Calendar, ExternalLink } from 'lucide-react';
import { renderArticleMarkup } from './RichTextEditor';

export default function ArticlePreview({ article, onClose }) {
  if (!article) return null;

  const refs =
    article.references?.length > 0
      ? article.references
      : article.sourceName
      ? [{ label: article.sourceName, url: article.sourceUrl || 'https://wmo.int/' }]
      : [];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 90,
        background: 'rgba(7, 21, 18, 0.78)',
        backdropFilter: 'blur(6px)',
        display: 'grid',
        placeItems: 'center',
        padding: 20,
        overflowY: 'auto',
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Article Public Preview"
    >
      <div
        className="admin-panel"
        style={{
          maxWidth: 820,
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          marginBottom: 0,
          padding: 28,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <span className="data-badge data-badge--info">Public Environmental News Preview</span>
          <button type="button" className="a-btn" onClick={onClose}>
            <X size={15} />
            <span>Close Preview</span>
          </button>
        </div>

        <div className="news-kicker">
          {article.category} {article.country ? `· ${article.country}` : ''}
        </div>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 28, margin: '6px 0 10px' }}>
          {article.title || 'Untitled Environmental Story'}
        </h2>
        <p style={{ fontSize: 16, color: 'var(--ct-text-secondary)', margin: '0 0 16px' }}>
          {article.summary}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, fontSize: 12.5, color: 'var(--ct-text-muted)', padding: '10px 0', borderTop: '1px solid var(--ct-border)', borderBottom: '1px solid var(--ct-border)', marginBottom: 18 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <Building2 size={14} /> {article.publisher} · {article.authorName}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <MapPin size={14} /> {article.country || 'Arab Region'}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <Calendar size={14} /> {new Date(article.publishedAt || Date.now()).toLocaleDateString()}
          </span>
        </div>

        {article.image && (
          <img
            src={article.image}
            alt={article.title}
            style={{ width: '100%', maxHeight: 340, objectFit: 'cover', borderRadius: 10, marginBottom: 18 }}
          />
        )}

        <div
          style={{ fontFamily: 'var(--font-serif)', fontSize: 17.5 }}
          dangerouslySetInnerHTML={{
            __html:
              article.contentHtml ||
              renderArticleMarkup(Array.isArray(article.content) ? article.content.join('\n\n') : article.bodyText || ''),
          }}
        />

        {article.additionalImages?.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10, marginTop: 18 }}>
            {article.additionalImages.map((img, i) => (
              <figure key={i} style={{ margin: 0 }}>
                <img src={img.url} alt={img.caption || 'Attachment'} style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 8 }} />
                {img.caption && <figcaption style={{ fontSize: 12, color: 'var(--ct-text-muted)', marginTop: 4 }}>{img.caption}</figcaption>}
              </figure>
            ))}
          </div>
        )}

        {article.videoUrl && (
          <div style={{ marginTop: 16 }}>
            <video src={article.videoUrl} controls style={{ width: '100%', maxHeight: 280, borderRadius: 8 }} />
            {article.videoCaption && <div style={{ fontSize: 12.5, color: 'var(--ct-text-muted)', marginTop: 4 }}>{article.videoCaption}</div>}
          </div>
        )}

        {refs.length > 0 && (
          <div style={{ marginTop: 22, padding: 14, borderRadius: 10, background: 'var(--ct-bg-elevated)', border: '1px solid var(--ct-border)' }}>
            <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: 'var(--ct-text-muted)', marginBottom: 8 }}>
              Sources &amp; References
            </div>
            <div style={{ display: 'grid', gap: 6 }}>
              {refs.map((r, i) => (
                <a key={i} href={r.url} target="_blank" rel="noreferrer" style={{ fontSize: 13.5, color: 'var(--ct-accent)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <ExternalLink size={13} />
                  <span>{r.label || r.url}</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
