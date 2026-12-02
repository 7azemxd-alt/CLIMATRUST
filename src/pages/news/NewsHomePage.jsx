import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Clock,
  Filter,
  Info,
  Radio,
  FileText,
  Search,
} from 'lucide-react';
import NewsLayout from '../../layouts/NewsLayout';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import {
  LAST_7_DAYS_TIMELINE,
  NEXT_7_DAYS_OUTLOOK,
  WEEKLY_REPORTS,
} from '../../data/newsData';
import { useNewsStore, PUBLISHER_CATEGORIES } from '../../hooks/useNewsStore';
import { fetchUsgsEarthquakes } from '../../services/usgsService';
import { fetchNasaEonetEvents } from '../../services/eonetService';

const SLUG_TO_CATEGORY = {
  'climate-change': 'Climate Change',
  weather: 'Weather and Atmospheric Events',
  'natural-disasters': 'Natural Disasters',
  'earth-space': 'Earth & Space',
};

export default function NewsHomePage({ mode = 'home' }) {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') || '';

  const { publishedArticles } = useNewsStore();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [timelineFilter, setTimelineFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');
  const [localSearch, setLocalSearch] = useState(urlQuery);

  const [liveObservations, setLiveObservations] = useState([]);
  const [liveStatus, setLiveStatus] = useState({ isLive: false, label: 'Loading observations...' });

  useEffect(() => {
    setLocalSearch(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    if (mode === 'category' && slug) {
      setSelectedCategory(SLUG_TO_CATEGORY[slug] || 'All');
    } else {
      setSelectedCategory('All');
    }
  }, [mode, slug]);

  useEffect(() => {
    let active = true;
    async function loadNow() {
      const [eq, eonet] = await Promise.all([fetchUsgsEarthquakes('day'), fetchNasaEonetEvents(10)]);
      if (!active) return;

      const eqObs = eq.events.slice(0, 2).map((e) => ({
        id: `live-eq-${e.id}`,
        kicker: `USGS Seismic · M${e.magnitude}`,
        title: e.place,
        detail: `Depth ${e.depthKm} km · ${new Date(e.time).toLocaleString()}`,
        urgent: e.magnitude >= 5.5,
      }));

      const eonetObs = eonet.events.slice(0, 2).map((e) => ({
        id: `live-eonet-${e.id}`,
        kicker: `NASA EONET · ${e.category}`,
        title: e.title,
        detail: `Verified observation · ${new Date(e.date).toLocaleDateString()}`,
        urgent: false,
      }));

      setLiveObservations([...eqObs, ...eonetObs]);
      setLiveStatus({
        isLive: eq.isLive || eonet.isLive,
        label: eq.isLive || eonet.isLive ? 'Live Public Observations (USGS / NASA EONET)' : 'Sample Observation Feed',
      });
    }
    loadNow();
    return () => {
      active = false;
    };
  }, []);

  const availableCategories = useMemo(() => {
    const used = new Set(publishedArticles.map((a) => a.category));
    const merged = Array.from(new Set([...PUBLISHER_CATEGORIES, ...used]));
    return ['All', ...merged.filter((c) => used.has(c) || PUBLISHER_CATEGORIES.includes(c))];
  }, [publishedArticles]);

  const featuredArticle = publishedArticles.find((a) => a.featured) || publishedArticles[0];

  const filteredArticles = useMemo(() => {
    let list = [...publishedArticles];

    if (mode === 'latest') {
      list.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
    }

    if (selectedCategory === 'Earth & Space') {
      list = list.filter(
        (a) =>
          a.category === 'Earth and Environment' ||
          a.category === 'Science and Research' ||
          a.category === 'Satellite Discoveries' ||
          a.category === 'Environmental Research'
      );
    } else if (selectedCategory === 'Weather and Atmospheric Events') {
      list = list.filter(
        (a) => a.category === 'Weather and Atmospheric Events' || a.category === 'Extreme Weather'
      );
    } else if (selectedCategory !== 'All') {
      list = list.filter((a) => a.category === selectedCategory);
    }

    const q = (mode === 'search' ? urlQuery : localSearch).trim().toLowerCase();
    if (q) {
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.summary.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q) ||
          (a.publisher || '').toLowerCase().includes(q)
      );
    }

    if (dateFilter) {
      list = list.filter((a) => a.publishedAt.startsWith(dateFilter));
    }

    return list;
  }, [publishedArticles, mode, selectedCategory, urlQuery, localSearch, dateFilter]);

  const filteredTimeline = useMemo(() => {
    if (timelineFilter === 'All') return LAST_7_DAYS_TIMELINE;
    return LAST_7_DAYS_TIMELINE.filter((item) => item.category === timelineFilter);
  }, [timelineFilter]);

  const timelineTypes = ['All', 'Earthquake', 'Flood', 'Wildfire', 'Storm', 'Heatwave', 'Volcanic Activity', 'Climate Announcement'];

  if (mode === 'weekly') {
    return (
      <NewsLayout>
        <h2 className="news-section-heading">
          <span>Weekly Environmental &amp; Hazard Reports</span>
          <DataSourceBadge isLive={false} label="Editorial Synthesis Archive" />
        </h2>
        <div style={{ display: 'grid', gap: 20 }}>
          {WEEKLY_REPORTS.map((rep) => (
            <article key={rep.id} className="news-panel">
              <div className="news-kicker">
                <FileText size={14} />
                <span>{rep.week}</span>
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, margin: '6px 0 12px' }}>{rep.title}</h3>
              <ul style={{ margin: '0 0 14px', paddingLeft: 20, lineHeight: 1.7, color: 'var(--ct-text-secondary)' }}>
                {rep.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
              <div style={{ fontSize: 13, color: 'var(--ct-text-muted)' }}>Compiled by {rep.editor}</div>
            </article>
          ))}
        </div>
      </NewsLayout>
    );
  }

  return (
    <NewsLayout>
      {mode === 'home' && featuredArticle && (
        <section className="news-hero-grid">
          <article className="news-featured-card">
            <div className="news-featured-media">
              <img src={featuredArticle.image} alt={featuredArticle.title} />
            </div>
            <div className="news-featured-body">
              <div className="news-kicker">
                <span>Featured Report · {featuredArticle.category}</span>
                <DataSourceBadge isLive={false} label="Approved & Published" />
              </div>
              <h2 className="news-featured-title">{featuredArticle.title}</h2>
              <p className="news-summary">{featuredArticle.summary}</p>
              <div className="news-meta">
                <span>
                  <strong>{featuredArticle.publisher}</strong> ·{' '}
                  {new Date(featuredArticle.publishedAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
                <Link
                  to={`/news/article/${featuredArticle.id}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontWeight: 700,
                    color: 'var(--ct-accent)',
                  }}
                >
                  <span>Read More</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </article>

          <aside className="news-live-column">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '2px solid var(--ct-border-strong)', paddingBottom: 8 }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Radio size={18} color="#E5A63B" />
                <span>What&apos;s Happening Now?</span>
              </h3>
            </div>
            <DataSourceBadge isLive={liveStatus.isLive} label={liveStatus.label} />

            {publishedArticles.filter((a) => a.breaking).map((b) => (
              <Link key={b.id} to={`/news/article/${b.id}`} className="news-now-item news-now-item--urgent">
                <div className="news-kicker news-kicker--breaking">Breaking · {b.category}</div>
                <h4>{b.title}</h4>
                <p>{b.summary}</p>
              </Link>
            ))}

            {liveObservations.map((obs) => (
              <div key={obs.id} className={`news-now-item ${obs.urgent ? 'news-now-item--urgent' : ''}`}>
                <div className="news-kicker">{obs.kicker}</div>
                <h4>{obs.title}</h4>
                <p>{obs.detail}</p>
              </div>
            ))}
          </aside>
        </section>
      )}

      <section style={{ marginBottom: 24 }}>
        <h2 className="news-section-heading">
          <span>
            {mode === 'search'
              ? `Search Results${urlQuery ? ` for "${urlQuery}"` : ''}`
              : mode === 'latest'
              ? 'Latest Published Dispatches'
              : selectedCategory !== 'All'
              ? selectedCategory
              : 'All Published Environmental Coverage'}
          </span>
          <span style={{ fontSize: 13, fontFamily: 'var(--font-sans)', fontWeight: 500, color: 'var(--ct-text-muted)' }}>
            {filteredArticles.length} published articles
          </span>
        </h2>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            {availableCategories.slice(0, 11).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 999,
                  border: '1px solid var(--ct-border)',
                  background: selectedCategory === cat ? 'var(--ct-accent)' : 'var(--ct-surface)',
                  color: selectedCategory === cat ? '#ffffff' : 'var(--ct-text-secondary)',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: 'var(--ct-text-muted)' }}>
              <Calendar size={14} />
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                aria-label="Filter news by publication date"
                className="ct-input"
                style={{ padding: '5px 9px', fontSize: 12.5 }}
              />
              {dateFilter && (
                <button
                  type="button"
                  onClick={() => setDateFilter('')}
                  style={{ border: 'none', background: 'transparent', color: 'var(--ct-accent)', cursor: 'pointer', fontWeight: 600 }}
                >
                  Clear
                </button>
              )}
            </div>
            {mode === 'search' && (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Search size={14} color="var(--ct-text-muted)" />
                <input
                  type="text"
                  value={localSearch}
                  onChange={(e) => {
                    setLocalSearch(e.target.value);
                    setSearchParams(e.target.value ? { q: e.target.value } : {});
                  }}
                  placeholder="Refine search..."
                  className="ct-input"
                  style={{ padding: '6px 10px', fontSize: 13 }}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {filteredArticles.length === 0 ? (
        <div className="news-panel" style={{ textAlign: 'center', padding: 48, marginBottom: 40 }}>
          <p style={{ fontSize: 16, color: 'var(--ct-text-muted)', margin: '0 0 12px' }}>
            No published articles matched your current category, date, or search filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setDateFilter('');
              setLocalSearch('');
              setSearchParams({});
            }}
            className="a-btn a-btn--primary"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <section className="news-cards-grid">
          {filteredArticles.map((article) => (
            <article key={article.id} className="news-article-card">
              <div>
                <div className="news-card-img">
                  <img src={article.image} alt={article.title} />
                </div>
                <div className="news-card-body">
                  <div>
                    <div className="news-kicker">{article.category}</div>
                    <h3 className="news-card-title">
                      <Link to={`/news/article/${article.id}`}>{article.title}</Link>
                    </h3>
                    <p className="news-card-summary">{article.summary}</p>
                  </div>
                </div>
              </div>

              <div
                style={{
                  padding: '12px 18px 16px',
                  borderTop: '1px solid var(--ct-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: 12.5,
                  color: 'var(--ct-text-muted)',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Clock size={13} />
                  {new Date(article.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} ·{' '}
                  {article.readTime}
                </span>
                <Link to={`/news/article/${article.id}`} style={{ fontWeight: 700, color: 'var(--ct-accent)' }}>
                  Read More →
                </Link>
              </div>
            </article>
          ))}
        </section>
      )}

      <section className="news-briefings-grid">
        <div className="news-panel">
          <h2 className="news-section-heading" style={{ fontSize: 21 }}>
            <span>What Happened During the Last 7 Days?</span>
            <DataSourceBadge isLive={false} label="Chronological Briefing" />
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 18 }}>
            <Filter size={14} color="var(--ct-text-muted)" />
            {timelineTypes.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTimelineFilter(t)}
                style={{
                  padding: '4px 10px',
                  borderRadius: 999,
                  border: '1px solid var(--ct-border)',
                  background: timelineFilter === t ? 'var(--ct-accent)' : 'var(--ct-bg)',
                  color: timelineFilter === t ? '#ffffff' : 'var(--ct-text-secondary)',
                  fontSize: 11.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="news-timeline">
            {filteredTimeline.map((item) => (
              <div key={item.id} className="news-timeline-item">
                <div className="news-timeline-dot" />
                <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ct-accent-2)', textTransform: 'uppercase' }}>
                  {item.date} · {item.category} · {item.region}
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 17, fontWeight: 700, margin: '3px 0' }}>
                  {item.title}
                </div>
                <div style={{ fontSize: 13.5, color: 'var(--ct-text-muted)', lineHeight: 1.5 }}>{item.summary}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="news-panel">
          <h2 className="news-section-heading" style={{ fontSize: 21 }}>
            <span>What&apos;s Expected During the Next 7 Days?</span>
            <DataSourceBadge isLive={false} label="Official Forecast Summary" />
          </h2>

          <div className="news-outlook-grid">
            {NEXT_7_DAYS_OUTLOOK.map((out) => (
              <div key={out.id} className="news-outlook-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 5 }}>
                  <span className="news-kicker" style={{ marginBottom: 0 }}>
                    {out.type} · {out.horizon}
                  </span>
                  <span className={`sev-pill ${out.level === 'Warning' ? 'sev-warning' : 'sev-info'}`}>
                    {out.level}
                  </span>
                </div>
                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{out.region}</div>
                <p style={{ margin: '0 0 6px', fontSize: 13.5, color: 'var(--ct-text-secondary)', lineHeight: 1.5 }}>{out.summary}</p>
                <div style={{ fontSize: 11.5, color: 'var(--ct-text-muted)' }}>Source: {out.authority}</div>
              </div>
            ))}
          </div>

          <div className="news-disclaimer-box">
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
              <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                <strong>Scientific Integrity Notice:</strong> 7-day outlooks cover meteorological phenomena only.
                CLIMATRUST never displays invented predictions for earthquakes or volcanic eruptions.
              </span>
            </div>
          </div>
        </div>
      </section>
    </NewsLayout>
  );
}
