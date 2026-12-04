import React, { createContext, useContext, useState } from 'react';
import { NEWS_ARTICLES } from '../data/newsData';

const NEWS_STORAGE_KEY = 'climatrust_news_articles_arab_v3';

export const PUBLISHER_CATEGORIES = [
  'Climate Change',
  'Natural Disasters',
  'Earthquakes',
  'Floods',
  'Wildfires',
  'Extreme Weather',
  'Storms & Cyclones',
  'Heatwaves',
  'Environmental Research',
  'Satellite Discoveries',
  'Global Environmental Updates',
  'Early Warning Announcements',
];

export const ARTICLE_WORKFLOW_STATES = [
  'Draft',
  'Pending Review',
  'Under Review',
  'Approved',
  'Published',
  'Rejected',
  'Archived',
];

function buildInitialArticles() {
  const publishedBase = NEWS_ARTICLES.map((a, idx) => ({
    ...a,
    status: 'Published',
    country: a.country || 'Egypt',
    affectedRegion: a.affectedRegion || 'Arab Region',
    locationInfo: a.affectedRegion || a.country || 'Arab Region',
    authorEmail: idx % 2 === 0 ? 'editor@climatrust.demo' : 'k.takahashi@kyoto-earth.example.jp',
    authorName: idx % 2 === 0 ? 'Tariq El-Masry' : 'Dr. Kenji Takahashi',
    tags: [a.category, a.country || 'Arab World', 'Earth Observation'],
    additionalImages: [],
    videoUrl: '',
    scheduledAt: '',
    views: 0,
    feedback: '',
  }));

  const workflowSamples = [
    {
      id: 'pub-draft-301',
      title: 'Upper Nile & Blue Nile Soil Moisture Anomalies Ahead of Winter Shifts',
      category: 'Floods',
      country: 'Sudan',
      affectedRegion: 'Khartoum & Blue Nile Basin',
      locationInfo: 'Blue Nile Confluence, Khartoum State',
      section: 'floods',
      featured: false,
      breaking: false,
      publisher: 'Mediterranean Climate Science Desk',
      authorName: 'Tariq El-Masry',
      authorEmail: 'editor@climatrust.demo',
      publishedAt: '2026-12-04T10:00:00Z',
      readTime: '4 min read',
      image: '/images/hazard-flood.jpg',
      additionalImages: [],
      videoUrl: '',
      scheduledAt: '',
      summary: 'Draft hydrological bulletin assessing late-season catchment saturation along the Blue Nile corridor.',
      sourceName: 'Nile Basin Monitoring Initiative',
      sourceUrl: 'https://www.nilebasin.org/',
      tags: ['Floods', 'Sudan', 'Hydrology'],
      status: 'Draft',
      views: 0,
      feedback: '',
      content: [
        'Satellite microwave soil moisture composites show elevated saturation across tributary sub-basins.',
        'Regional authorities continue monitoring downstream gauges ahead of seasonal transitions.',
      ],
    },
    {
      id: 'pub-pending-302',
      title: 'VIIRS Nighttime Thermal Scans Support Maghreb Wildfire Perimeter Tracking',
      category: 'Wildfires',
      country: 'Algeria',
      affectedRegion: 'Kabylie & Tell Atlas',
      locationInfo: 'Tizi Ouzou & Bejaia Mountain Ridges',
      section: 'wildfires',
      featured: false,
      breaking: false,
      publisher: 'Mediterranean Climate Science Desk',
      authorName: 'Tariq El-Masry',
      authorEmail: 'editor@climatrust.demo',
      publishedAt: '2026-12-04T08:15:00Z',
      readTime: '4 min read',
      image: '/images/hazard-wildfire.jpg',
      additionalImages: [],
      videoUrl: '',
      scheduledAt: '',
      summary: 'Pending review briefing on 375-meter VIIRS thermal bands supporting overnight fire containment.',
      sourceName: 'NASA EONET / Maghreb Forestry',
      sourceUrl: 'https://eonet.gsfc.nasa.gov/',
      tags: ['Wildfires', 'Algeria', 'VIIRS'],
      status: 'Pending Review',
      views: 0,
      feedback: '',
      content: [
        'Nighttime infrared passes enable rapid detection of active brushfire lines during calm wind windows.',
        'Submitted for editorial verification prior to public feed release.',
      ],
    },
    {
      id: 'pub-scheduled-303',
      title: 'Weekend Arabian Peninsula Dust & Coastal Wind Outlook',
      category: 'Extreme Weather',
      country: 'Saudi Arabia',
      affectedRegion: 'Central & Eastern Provinces',
      locationInfo: 'Riyadh to Dammam Corridor',
      section: 'weather',
      featured: false,
      breaking: false,
      publisher: 'Mediterranean Climate Science Desk',
      authorName: 'Tariq El-Masry',
      authorEmail: 'editor@climatrust.demo',
      publishedAt: '2026-12-05T08:00:00Z',
      readTime: '3 min read',
      image: '/images/hazard-weather.jpg',
      additionalImages: [],
      videoUrl: '',
      scheduledAt: '2026-12-05T08:00',
      summary: 'Scheduled advisory highlighting Shamal wind gusts and visibility precautions across desert highways.',
      sourceName: 'Open-Meteo & Regional Met Office',
      sourceUrl: 'https://open-meteo.com/',
      tags: ['Extreme Weather', 'Saudi Arabia', 'Dust'],
      status: 'Scheduled',
      views: 0,
      feedback: '',
      content: [
        'Moderate-to-brisk northwesterly winds may raise localized dust plumes along open desert corridors.',
      ],
    },
    {
      id: 'pub-rejected-304',
      title: 'Preliminary Red Sea Coastal Swell Note',
      category: 'Storms',
      country: 'Yemen',
      affectedRegion: 'Gulf of Aden Littoral',
      locationInfo: 'Aden & Socotra Approaches',
      section: 'storms',
      featured: false,
      breaking: false,
      publisher: 'Mediterranean Climate Science Desk',
      authorName: 'Tariq El-Masry',
      authorEmail: 'editor@climatrust.demo',
      publishedAt: '2026-12-02T09:00:00Z',
      readTime: '3 min read',
      image: '/images/hazard-storm.jpg',
      additionalImages: [],
      videoUrl: '',
      scheduledAt: '',
      summary: 'Coastal wave height update awaiting official maritime bulletin reference before publication.',
      sourceName: 'Regional Maritime Desk',
      sourceUrl: 'https://wmo.int/',
      tags: ['Storms', 'Yemen'],
      status: 'Rejected',
      views: 0,
      feedback: 'Please cite the official meteorological bulletin link and wave-height range before republishing.',
      content: [
        'Elevated coastal swells are moving westward along the Gulf of Aden coastline.',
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
    const exists = articleInput.id && articles.some((a) => a.id === articleInput.id);
    if (exists) {
      persist(articles.map((a) => (a.id === articleInput.id ? { ...a, ...articleInput } : a)));
      return articleInput.id;
    }
    const id = `art-${Date.now()}`;
    const created = {
      ...articleInput,
      id,
      views: 0,
      publishedAt: articleInput.scheduledAt || new Date().toISOString(),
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

  const incrementArticleView = (id) => {
    setArticles((prev) => {
      const next = prev.map((a) => (a.id === id ? { ...a, views: (a.views || 0) + 1 } : a));
      try {
        localStorage.setItem(NEWS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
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
        incrementArticleView,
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
