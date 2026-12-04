import React, { useState } from 'react';
import {
  Image as ImageIcon,
  Video,
  PenSquare,
  Save,
  Send,
  Eye,
  Plus,
  Trash2,
  X,
  Upload,
} from 'lucide-react';
import RichTextEditor, { renderArticleMarkup } from './RichTextEditor';
import MediaUploader from './MediaUploader';
import ArticlePreview from './ArticlePreview';
import { PUBLISHER_CATEGORIES } from '../../hooks/useNewsStore';
import { ARAB_COUNTRIES } from '../../data/arabCountries';

const PRESET_COVERS = [
  { label: 'Floods — River Overflow', value: '/images/hazard-flood.jpg' },
  { label: 'Wildfires — Forest Fire', value: '/images/hazard-wildfire.jpg' },
  { label: 'Earthquakes — Fault & Roadway', value: '/images/hazard-earthquake.jpg' },
  { label: 'Extreme Weather — Storm Clouds', value: '/images/hazard-weather.jpg' },
  { label: 'Heatwaves — Arid Drought Land', value: '/images/hazard-heatwave.jpg' },
  { label: 'Storms — Ocean Cyclone', value: '/images/hazard-storm.jpg' },
];

export default function ArticleComposer({
  user,
  existingArticle = null,
  onSaveArticle,
  onCancelEdit,
  defaultExpandedMode = null, // null | 'photo' | 'video' | 'article'
}) {
  const [composerMode, setComposerMode] = useState(
    existingArticle ? 'article' : defaultExpandedMode
  );
  const [title, setTitle] = useState(existingArticle?.title || '');
  const [summary, setSummary] = useState(existingArticle?.summary || '');
  const [bodyText, setBodyText] = useState(
    existingArticle?.content ? existingArticle.content.join('\n\n') : ''
  );
  const [category, setCategory] = useState(existingArticle?.category || PUBLISHER_CATEGORIES[0]);
  const [country, setCountry] = useState(existingArticle?.country || 'Egypt');
  const [coverImage, setCoverImage] = useState(existingArticle?.image || PRESET_COVERS[0].value);
  const [images, setImages] = useState(existingArticle?.additionalImages || []);
  const [video, setVideo] = useState(
    existingArticle?.videoUrl
      ? { url: existingArticle.videoUrl, caption: existingArticle.videoCaption || '', name: 'Video' }
      : null
  );
  const [tagsInput, setTagsInput] = useState((existingArticle?.tags || ['Environment', 'Arab World']).join(', '));
  const [keywordsInput, setKeywordsInput] = useState(existingArticle?.keywords || 'climate, monitoring, early warning');
  const [authorName, setAuthorName] = useState(existingArticle?.authorName || user?.name || '');
  const [publisherOrg, setPublisherOrg] = useState(existingArticle?.publisher || user?.institutionName || '');
  const [references, setReferences] = useState(
    existingArticle?.references?.length
      ? existingArticle.references
      : [{ label: existingArticle?.sourceName || 'World Meteorological Organization', url: existingArticle?.sourceUrl || 'https://wmo.int/' }]
  );
  const [quickText, setQuickText] = useState('');
  const [error, setError] = useState('');
  const [confirmMsg, setConfirmMsg] = useState('');
  const [previewOpen, setPreviewOpen] = useState(false);

  const initials = (user?.name || 'NP')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleCoverUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setCoverImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const addReference = () => {
    setReferences((prev) => [...prev, { label: '', url: 'https://' }]);
  };

  const updateReference = (idx, key, val) => {
    setReferences((prev) => prev.map((r, i) => (i === idx ? { ...r, [key]: val } : r)));
  };

  const removeReference = (idx) => {
    setReferences((prev) => prev.filter((_, i) => i !== idx));
  };

  const buildPayload = (targetStatus) => {
    const cleanBody = (composerMode === 'article' ? bodyText : quickText || bodyText).trim();
    const cleanTitle =
      title.trim() ||
      (cleanBody ? cleanBody.split('\n')[0].slice(0, 85) : '');
    const cleanSummary =
      summary.trim() || (cleanBody ? cleanBody.slice(0, 160) : '');

    const cleanRefs = references.filter((r) => r.label.trim() || (r.url && r.url !== 'https://'));

    return {
      id: existingArticle?.id,
      title: cleanTitle,
      summary: cleanSummary,
      category,
      country,
      affectedRegion: country,
      section: category.toLowerCase().replace(/\s+/g, '-'),
      featured: existingArticle?.featured || false,
      breaking: existingArticle?.breaking || false,
      publisher: publisherOrg.trim() || user?.institutionName || 'Verified News Desk',
      authorName: authorName.trim() || user?.name || 'News Publisher',
      authorEmail: existingArticle?.authorEmail || user?.email || '',
      image: images[0]?.url || coverImage,
      additionalImages: images,
      videoUrl: video?.url || '',
      videoCaption: video?.caption || '',
      tags: tagsInput.split(',').map((t) => t.trim()).filter(Boolean),
      keywords: keywordsInput,
      references: cleanRefs,
      sourceName: cleanRefs[0]?.label || 'Institutional Observatory',
      sourceUrl: cleanRefs[0]?.url || 'https://wmo.int/',
      readTime: `${Math.max(1, Math.ceil(cleanBody.split(/\s+/).length / 180))} min read`,
      status: targetStatus,
      feedback: targetStatus === 'Pending Review' ? '' : existingArticle?.feedback || '',
      content: cleanBody.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean),
      contentHtml: renderArticleMarkup(cleanBody),
      updatedAt: new Date().toISOString(),
      createdAt: existingArticle?.createdAt || existingArticle?.publishedAt || new Date().toISOString(),
    };
  };

  const handleAction = (targetStatus) => {
    setError('');
    setConfirmMsg('');
    const payload = buildPayload(targetStatus);
    if (!payload.title || payload.content.length === 0) {
      setError('Please enter a headline and article/post content before saving or submitting.');
      return;
    }

    if (targetStatus === 'Pending Review') {
      if (!window.confirm('Submit this article to Administrators for moderation review before publication?')) {
        return;
      }
    }

    onSaveArticle(payload);
    setConfirmMsg(
      targetStatus === 'Draft'
        ? 'Draft saved to your workspace.'
        : 'Article submitted for Administrator review (Pending Review).'
    );

    if (!existingArticle) {
      setTitle('');
      setSummary('');
      setBodyText('');
      setQuickText('');
      setImages([]);
      setVideo(null);
      setComposerMode(null);
    }
  };

  return (
    <div className="admin-panel" style={{ padding: 22 }}>
      {/* Facebook / LinkedIn-style Composer Entry Card */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #43A66C, #075747)',
            color: '#fff',
            display: 'grid',
            placeItems: 'center',
            fontWeight: 800,
            fontSize: 15,
            flexShrink: 0,
            overflow: 'hidden',
          }}
        >
          {user?.avatar ? (
            <img src={user.avatar} alt={user.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            initials
          )}
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 14.5 }}>{user?.name}</div>
          <div style={{ fontSize: 12, color: 'var(--ct-text-muted)' }}>{user?.institutionName}</div>
        </div>

        {composerMode && !existingArticle && (
          <button
            type="button"
            className="a-btn"
            onClick={() => setComposerMode(null)}
            aria-label="Collapse composer"
          >
            <X size={14} />
            <span>Close</span>
          </button>
        )}
      </div>

      {/* Clickable Facebook/LinkedIn-style Prompt Input */}
      {composerMode !== 'article' && (
        <textarea
          className="a-input"
          rows={composerMode ? 3 : 2}
          style={{
            width: '100%',
            borderRadius: 14,
            padding: '13px 16px',
            fontSize: 14.5,
            cursor: 'text',
            marginBottom: 12,
          }}
          placeholder="What's happening in the world of our environment? Share an environmental update, discovery, or important story..."
          value={quickText}
          onFocus={() => {
            if (!composerMode) setComposerMode('photo');
          }}
          onChange={(e) => setQuickText(e.target.value)}
        />
      )}

      {/* Three Entry Action Buttons: Photo | Video | Write Article */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: 10,
          paddingTop: 10,
          borderTop: '1px solid var(--ct-border)',
        }}
      >
        <button
          type="button"
          className={`a-btn ${composerMode === 'photo' ? 'a-btn--cyan' : ''}`}
          style={{ justifyContent: 'center', padding: '10px 12px' }}
          onClick={() => setComposerMode('photo')}
        >
          <ImageIcon size={17} color="#43A66C" />
          <span>Photo</span>
        </button>

        <button
          type="button"
          className={`a-btn ${composerMode === 'video' ? 'a-btn--cyan' : ''}`}
          style={{ justifyContent: 'center', padding: '10px 12px' }}
          onClick={() => setComposerMode('video')}
        >
          <Video size={17} color="#168C91" />
          <span>Video</span>
        </button>

        <button
          type="button"
          className={`a-btn ${composerMode === 'article' ? 'a-btn--cyan' : ''}`}
          style={{ justifyContent: 'center', padding: '10px 12px' }}
          onClick={() => {
            if (quickText && !bodyText) setBodyText(quickText);
            setComposerMode('article');
          }}
        >
          <PenSquare size={17} color="#E5A63B" />
          <span>Write Article</span>
        </button>
      </div>

      {error && (
        <div style={{ marginTop: 14, padding: 11, borderRadius: 9, background: 'rgba(220,38,38,0.14)', color: '#ef4444', fontSize: 13 }}>
          {error}
        </div>
      )}

      {confirmMsg && (
        <div style={{ marginTop: 14, padding: 11, borderRadius: 9, background: 'var(--ct-surface-soft)', border: '1px solid var(--ct-accent)', fontSize: 13, fontWeight: 600 }}>
          {confirmMsg}
        </div>
      )}

      {/* Photo or Video Quick Post Modes */}
      {(composerMode === 'photo' || composerMode === 'video') && (
        <div style={{ marginTop: 16, display: 'grid', gap: 12 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
            <input
              type="text"
              className="a-input"
              placeholder="Enter your article headline..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <select className="a-select" value={category} onChange={(e) => setCategory(e.target.value)}>
              {PUBLISHER_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select className="a-select" value={country} onChange={(e) => setCountry(e.target.value)}>
              {ARAB_COUNTRIES.map((c) => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          <MediaUploader
            mode={composerMode}
            images={images}
            onChangeImages={setImages}
            video={video}
            onChangeVideo={setVideo}
          />

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="a-btn" onClick={() => setPreviewOpen(true)}>
              <Eye size={14} /> Preview
            </button>
            <button type="button" className="a-btn" onClick={() => handleAction('Draft')}>
              <Save size={14} /> Save Draft
            </button>
            <button type="button" className="a-btn a-btn--primary" onClick={() => handleAction('Pending Review')}>
              <Send size={14} /> Submit for Review
            </button>
          </div>
        </div>
      )}

      {/* Full Spacious Editorial Article Editor */}
      {composerMode === 'article' && (
        <div style={{ marginTop: 20, display: 'grid', gap: 14 }}>
          <div className="admin-login-field" style={{ marginBottom: 0 }}>
            <label>Article Title *</label>
            <input
              type="text"
              className="a-input"
              style={{ fontSize: 17, fontWeight: 700, padding: '12px 14px' }}
              placeholder="Enter your article headline..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="admin-login-field" style={{ marginBottom: 0 }}>
            <label>Short Description *</label>
            <textarea
              className="a-input"
              rows={2}
              placeholder="Write a short summary explaining what this article is about..."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12 }}>
            <div className="admin-login-field" style={{ marginBottom: 0 }}>
              <label>Article Classification *</label>
              <select className="a-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                {PUBLISHER_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="admin-login-field" style={{ marginBottom: 0 }}>
              <label>Country (Arab Region) *</label>
              <select className="a-select" value={country} onChange={(e) => setCountry(e.target.value)}>
                {ARAB_COUNTRIES.map((c) => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="admin-login-field" style={{ marginBottom: 0 }}>
              <label>Author Name</label>
              <input className="a-input" value={authorName} onChange={(e) => setAuthorName(e.target.value)} />
            </div>
            <div className="admin-login-field" style={{ marginBottom: 0 }}>
              <label>Publishing Organization</label>
              <input className="a-input" value={publisherOrg} onChange={(e) => setPublisherOrg(e.target.value)} />
            </div>
          </div>

          {/* Cover Image */}
          <div className="admin-login-field" style={{ marginBottom: 0 }}>
            <label>Cover Image</label>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
              <select
                className="a-select"
                value={PRESET_COVERS.some((p) => p.value === coverImage) ? coverImage : ''}
                onChange={(e) => e.target.value && setCoverImage(e.target.value)}
              >
                <option value="">Custom Uploaded Cover</option>
                {PRESET_COVERS.map((p) => (
                  <option key={p.value} value={p.value}>{p.label}</option>
                ))}
              </select>
              <label className="a-btn a-btn--cyan" style={{ cursor: 'pointer' }}>
                <Upload size={14} />
                <span>Upload Cover Image</span>
                <input type="file" accept="image/*" onChange={handleCoverUpload} style={{ display: 'none' }} />
              </label>
              {coverImage && (
                <button type="button" className="a-btn a-btn--danger" onClick={() => setCoverImage('')}>
                  Remove Cover
                </button>
              )}
            </div>
            {coverImage && (
              <img src={coverImage} alt="Cover preview" style={{ marginTop: 10, width: '100%', maxHeight: 220, objectFit: 'cover', borderRadius: 10, border: '1px solid var(--ct-border)' }} />
            )}
          </div>

          {/* Spacious Rich Text Editor */}
          <div className="admin-login-field" style={{ marginBottom: 0 }}>
            <label>Article Content *</label>
            <RichTextEditor value={bodyText} onChange={setBodyText} rows={11} />
          </div>

          <MediaUploader
            mode="both"
            images={images}
            onChangeImages={setImages}
            video={video}
            onChangeVideo={setVideo}
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div className="admin-login-field" style={{ marginBottom: 0 }}>
              <label>Article Tags (comma-separated)</label>
              <input className="a-input" value={tagsInput} onChange={(e) => setTagsInput(e.target.value)} />
            </div>
            <div className="admin-login-field" style={{ marginBottom: 0 }}>
              <label>Keywords</label>
              <input className="a-input" value={keywordsInput} onChange={(e) => setKeywordsInput(e.target.value)} />
            </div>
          </div>

          {/* Multiple Sources / References */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ct-text-secondary)' }}>
                Sources &amp; References ({references.length})
              </label>
              <button type="button" className="a-btn" style={{ padding: '4px 10px', fontSize: 12 }} onClick={addReference}>
                <Plus size={13} /> Add Reference
              </button>
            </div>
            <div style={{ display: 'grid', gap: 8 }}>
              {references.map((ref, idx) => (
                <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr auto', gap: 8 }}>
                  <input
                    className="a-input"
                    placeholder="Source / Agency Name"
                    value={ref.label}
                    onChange={(e) => updateReference(idx, 'label', e.target.value)}
                  />
                  <input
                    className="a-input"
                    type="url"
                    placeholder="https://..."
                    value={ref.url}
                    onChange={(e) => updateReference(idx, 'url', e.target.value)}
                  />
                  {references.length > 1 && (
                    <button type="button" className="a-btn a-btn--danger" onClick={() => removeReference(idx)} title="Remove reference">
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Composer Actions */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, paddingTop: 12, borderTop: '1px solid var(--ct-border)' }}>
            <div>
              {onCancelEdit && (
                <button type="button" className="a-btn" onClick={onCancelEdit}>
                  Cancel
                </button>
              )}
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button type="button" className="a-btn" onClick={() => handleAction('Draft')}>
                <Save size={15} />
                <span>Save Draft</span>
              </button>
              <button type="button" className="a-btn a-btn--cyan" onClick={() => setPreviewOpen(true)}>
                <Eye size={15} />
                <span>Preview</span>
              </button>
              <button type="button" className="a-btn a-btn--primary" onClick={() => handleAction('Pending Review')}>
                <Send size={15} />
                <span>Submit for Review</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {previewOpen && (
        <ArticlePreview
          article={buildPayload(existingArticle?.status || 'Draft')}
          onClose={() => setPreviewOpen(false)}
        />
      )}
    </div>
  );
}
