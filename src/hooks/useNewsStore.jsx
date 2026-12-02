import React, { createContext, useContext, useState } from 'react';
import { NEWS_ARTICLES } from '../data/newsData';

const NEWS_STORAGE_KEY = 'climatrust_news_articles_v2';

export const PUBLISHER_CATEGORIES = [
  'Climate Change',
  'Natural Disasters',
  'Earthquakes',
  'Floods',
  'Wildfires',
  'Extreme Weather',
  'Environmental Research',
  'Satellite Discoveries',
  'Global Environmental Updates',
  'Early Warning Announcements',
];

export const ARTICLE_WORKFLOW_STATES = [
  'Draft',
  'Submitted for Review',
  'Under Review',
  'Approved',
  'Published',
  'Rejected',
];

function buildInitialArticles() {
  const publishedBase = NEWS_ARTICLES.map((a, idx) => ({
    ...a,
    status: 'Published',
    authorEmail: idx % 2 === 0 ? 'editor@climatrust.demo' : 'k.takahashi@kyoto-earth.example.jp',
    authorName: idx % 2 === 0 ? 'Tariq El-Masry' : 'Dr. Kenji Takahashi',
    tags: [a.category, 'Earth Observation'],
    views: 1200 + idx * 340,
    feedback: '',
  }));

  const workflowSamples = [
    {
      id: 'pub-draft-201',
      title: 'Upper Nile Basin Soil Moisture Anomalies Ahead of Winter Monsoon Shift',
      category: 'Floods',
      section: 'climate',
      featured: false,
      breaking: false,
      publisher: 'Mediterranean Climate Science Desk',
      authorName: 'Tariq El-Masry',
      authorEmail: 'editor@climatrust.demo',
      publishedAt: '2026-12-02T16:00:00Z',
      readTime: '5 min read',
      image: '/images/news-watershed.svg',
      summary: 'Draft analysis reviewing soil saturation trends and early basin runoff telemetry.',
      sourceName: 'Copernicus CEMS & HydroWatch',
      sourceUrl: 'https://www.globalfloods.eu/',
      tags: ['Floods', 'Hydrology', 'East Africa'],
      status: 'Draft',
      views: 0,
      feedback: '',
      content: [
        'Preliminary satellite microwave soil moisture composites show elevated saturation across tributary sub-basins.',
        'Regional water authorities continue monitoring downstream discharge gauges ahead of seasonal transitions.',
      ],
    },
    {
      id: 'pub-review-202',
      title: 'VIIRS Nighttime Thermal Detection Improves Early Brushfire Perimeter Mapping',
      category: 'Wildfires',
      section: 'disasters',
      featured: false,
      breaking: false,
      publisher: 'Mediterranean Climate Science Desk',
      authorName: 'Tariq El-Masry',
      authorEmail: 'editor@climatrust.demo',
      publishedAt: '2026-12-02T12:15:00Z',
      readTime: '4 min read',
      image: '/images/news-satellite-orbit.svg',
      summary: 'Submitted briefing on 375-meter VIIRS thermal bands supporting overnight fire perimeter tracking.',
      sourceName: 'NASA LANCE / EONET',
      sourceUrl: 'https://eonet.gsfc.nasa.gov/',
      tags: ['Wildfires', 'Satellite Discoveries', 'VIIRS'],
      status: 'Submitted for Review',
      views: 0,
      feedback: '',
      content: [
        'Low-light visible and thermal infrared channels enable rapid detection of active fire lines during calm nighttime wind shifts.',
        'Submitted to CLIMATRUST editorial moderation queue for verification of source citations.',
      ],
    },
    {
      id: 'pub-rejected-203',
      title: 'Preliminary Coastal Swell Advisory Along Western Iberian Shelf',
      category: 'Early Warning Announcements',
      section: 'weather',
      featured: false,
      breaking: false,
      publisher: 'Mediterranean Climate Science Desk',
      authorName: 'Tariq El-Masry',
      authorEmail: 'editor@climatrust.demo',
      publishedAt: '2026-11-30T09:00:00Z',
      readTime: '3 min read',
      image: '/images/news-cyclone-storm.svg',
      summary: 'Coastal wave height update requiring official buoy station reference link before publication.',
      sourceName: 'MeteoAlarm Coastal Network',
      sourceUrl: 'https://www.meteoalarm.org/',
      tags: ['Early Warning Announcements', 'Coastal'],
      status: 'Rejected',
      views: 0,
      feedback: 'Please add the specific national meteorological agency bulletin reference and wave-buoy height threshold before resubmitting.',
      content: [
        'Long-period North Atlantic swells are approaching exposed western coastal harbors.',
        'Maritime advisories recommend caution for small craft.',
      ],
    },
  ];

  return [...workflowSamples, ...publishedBase];
}

function loadNewsStore() {
  try {
    const raw = localStorage.getItem(NEWS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : buildInitialArticles();
  } catch {
    return buildInitialArticles();
  }
}

const NewsStoreContext = createContext(null);

export function NewsStoreProvider({ children }) {
  const [articles, setArticles] = useState(() => loadNewsStore());

  const persist = (next) => {
    setArticles(next);
    try {
      localStorage.setItem(NEWS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const upsertArticle = (articleInput) => {
    const exists = articles.some((a) => a.id === articleInput.id);
    if (exists) {
      persist(articles.map((a) => (a.id === articleInput.id ? { ...a, ...articleInput } : a)));
      return articleInput.id;
    }
    const id = `art-${Date.now()}`;
    const created = {
      ...articleInput,
      id,
      views: 0,
      publishedAt: new Date().toISOString(),
    };
    persist([created, ...articles]);
    return id;
  };

  const updateArticleStatus = (id, status, feedback = '') => {
    persist(
      articles.map((a) =>
        a.id === id
          ? {
              ...a,
              status,
              feedback: feedback !== undefined ? feedback : a.feedback,
              publishedAt: status === 'Published' ? new Date().toISOString() : a.publishedAt,
            }
          : a
      )
    );
  };

  const deleteArticle = (id) => {
    persist(articles.filter((a) => a.id !== id));
  };

  const publishedArticles = articles.filter((a) => a.status === 'Published');

  return (
    <NewsStoreContext.Provider
      value={{
        articles,
        publishedArticles,
        upsertArticle,
        updateArticleStatus,
        deleteArticle,
      }}
    >
      {children}
    </NewsStoreContext.Provider>
  );
}

export function useNewsStore() {
  const ctx = useContext(NewsStoreContext);
  if (!ctx) throw new Error('useNewsStore must be used inside NewsStoreProvider');
  return ctx;
}
