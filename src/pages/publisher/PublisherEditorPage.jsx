import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, Send, Upload, ArrowLeft } from 'lucide-react';
import PublisherLayout from '../../layouts/PublisherLayout';
import { PUBLISHER_CATEGORIES, useNewsStore } from '../../hooks/useNewsStore';
import { useAuth } from '../../hooks/useAuth';

const PRESET_COVERS = [
  { label: 'Earth from Orbit (Emerald)', value: '/images/earth-orbit-emerald.jpg' },
  { label: 'Atmospheric Earth Horizon', value: '/images/earth-horizon.jpg' },
  { label: 'Ocean Altimetry Composite', value: '/images/news-ocean-satellite.svg' },
  { label: 'Cyclone Storm Spiral', value: '/images/news-cyclone-storm.svg' },
  { label: 'Seismic Fault Waveform', value: '/images/news-seismic-fault.svg' },
  { label: 'Watershed Hydrology', value: '/images/news-watershed.svg' },
  { label: 'Orbital Spectrometer', value: '/images/news-satellite-orbit.svg' },
];

export default function PublisherEditorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { articles, upsertArticle } = useNewsStore();
  const { user } = useAuth();

  const existing = id ? articles.find((a) => a.id === id) : null;

  const [title, setTitle] = useState(existing?.title || '');
  const [summary, setSummary] = useState(existing?.summary || '');
  const [category, setCategory] = useState(existing?.category || PUBLISHER_CATEGORIES[0]);
  const [tagsInput, setTagsInput] = useState((existing?.tags || ['Climate', 'Satellite']).join(', '));
  const [coverImage, setCoverImage] = useState(existing?.image || PRESET_COVERS[0].value);
  const [sourceName, setSourceName] = useState(existing?.sourceName || '');
  const [sourceUrl, setSourceUrl] = useState(existing?.sourceUrl || 'https://');
  const [bodyText, setBodyText] = useState((existing?.content || []).join('\n\n'));
  const [error, setError] = useState('');

  const handleCoverUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCoverImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (targetStatus) => {
    setError('');
    if (!title.trim() || !summary.trim() || !bodyText.trim()) {
      setError('Please enter an article title, short description, and full article content.');
      return;
    }

    if (targetStatus === 'Submitted for Review') {
      const confirmed = window.confirm('Submit this article for Administrator review before publication?');
      if (!confirmed) return;
    }

    const paragraphs = bodyText
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    upsertArticle({
      id: existing?.id,
      title: title.trim(),
      summary: summary.trim(),
      category,
      section: 'climate',
      featured: false,
      breaking: false,
      publisher: user?.institutionName || 'CLIMATRUST Contributor Desk',
      authorName: user?.name || 'Approved Publisher',
      authorEmail: user?.email || '',
      image: coverImage,
      sourceName: sourceName.trim() || 'Institutional Observation Desk',
      sourceUrl: sourceUrl.trim() || 'https://wmo.int/',
      tags: tagsInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      readTime: `${Math.max(2, Math.ceil(bodyText.split(/\s+/).length / 180))} min read`,
      status: targetStatus,
      feedback: targetStatus === 'Submitted for Review' ? '' : existing?.feedback || '',
      content: paragraphs,
    });

    navigate('/publisher/articles');
  };

  return (
    <PublisherLayout>
      <div className="admin-page-head">
        <div>
          <button type="button" className="a-btn" onClick={() => navigate('/publisher/articles')} style={{ marginBottom: 10 }}>
            <ArrowLeft size={14} />
            <span>Back to Articles</span>
          </button>
          <h1 className="admin-page-title">{existing ? 'Edit Article' : 'Create Environmental Article'}</h1>
          <p className="admin-page-sub">
            Draft, attach cover imagery and scientific sources, and submit to administrators for publication approval.
          </p>
        </div>
      </div>

      {error && (
        <div style={{ padding: 12, borderRadius: 10, background: 'rgba(220,38,38,0.14)', color: '#ef4444', marginBottom: 16 }}>
          {error}
        </div>
      )}

      <div className="admin-panel" style={{ maxWidth: 940 }}>
        <div className="admin-login-field">
          <label>Article Title *</label>
          <input className="a-input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Clear, factual environmental headline..." />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
          <div className="admin-login-field">
            <label>Category *</label>
            <select className="a-select" value={category} onChange={(e) => setCategory(e.target.value)}>
              {PUBLISHER_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="admin-login-field">
            <label>Tags &amp; Keywords (comma-separated)</label>
            <input className="a-input" value={tagsInput} onChange={(e) => setTagsInput(e.target.value)} placeholder="Satellite, Floods, Early Warning" />
          </div>
        </div>

        <div className="admin-login-field">
          <label>Short Description / Summary *</label>
          <textarea className="a-input" rows={2} value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="Concise editorial summary displayed on News Desk cards..." />
        </div>

        <div className="admin-login-field">
          <label>Cover Image (Upload Image File or Choose Earth Preset)</label>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <select className="a-select" value={PRESET_COVERS.some((p) => p.value === coverImage) ? coverImage : ''} onChange={(e) => e.target.value && setCoverImage(e.target.value)}>
              <option value="">Custom Uploaded Image</option>
              {PRESET_COVERS.map((p) => (
                <option key={p.value} value={p.value}>{p.label}</option>
              ))}
            </select>
            <label className="a-btn" style={{ cursor: 'pointer' }}>
              <Upload size={14} />
              <span>Upload Cover Image</span>
              <input type="file" accept="image/*" onChange={handleCoverUpload} style={{ display: 'none' }} />
            </label>
          </div>
          {coverImage && (
            <img
              src={coverImage}
              alt="Cover preview"
              style={{ marginTop: 10, width: '100%', maxHeight: 220, objectFit: 'cover', borderRadius: 10, border: '1px solid var(--ct-border)' }}
            />
          )}
        </div>

        <div className="admin-login-field">
          <label>Full Article Content * (Separate paragraphs with a blank line)</label>
          <textarea
            className="a-input"
            rows={8}
            value={bodyText}
            onChange={(e) => setBodyText(e.target.value)}
            placeholder="Write the full environmental report with clear attribution..."
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div className="admin-login-field">
            <label>Primary Scientific Source / Reference</label>
            <input className="a-input" value={sourceName} onChange={(e) => setSourceName(e.target.value)} placeholder="e.g., Copernicus Marine / USGS / WMO" />
          </div>
          <div className="admin-login-field">
            <label>Source Reference URL</label>
            <input className="a-input" type="url" value={sourceUrl} onChange={(e) => setSourceUrl(e.target.value)} placeholder="https://..." />
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 8 }}>
          <button type="button" className="a-btn" onClick={() => handleSave('Draft')}>
            <Save size={15} />
            <span>Save Draft</span>
          </button>
          <button type="button" className="a-btn a-btn--primary" onClick={() => handleSave('Submitted for Review')}>
            <Send size={15} />
            <span>Submit for Review</span>
          </button>
        </div>
      </div>
    </PublisherLayout>
  );
}
