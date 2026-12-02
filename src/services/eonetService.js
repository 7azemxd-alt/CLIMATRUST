import axios from 'axios';

const EONET_URL = 'https://eonet.gsfc.nasa.gov/api/v3/events';

const FALLBACK_EONET = [
  {
    id: 'EONET-DEMO-1',
    title: 'North Atlantic Extratropical Storm System',
    category: 'Severe Storms',
    categoryId: 'severeStorms',
    date: '2026-12-02T12:00:00Z',
    lat: 54.6,
    lng: -14.2,
    link: 'https://eonet.gsfc.nasa.gov/',
  },
  {
    id: 'EONET-DEMO-2',
    title: 'Mount Etna Volcanic Activity',
    category: 'Volcanoes',
    categoryId: 'volcanoes',
    date: '2026-12-01T18:00:00Z',
    lat: 37.75,
    lng: 14.99,
    link: 'https://eonet.gsfc.nasa.gov/',
  },
  {
    id: 'EONET-DEMO-3',
    title: 'Queensland Bushfire Complex',
    category: 'Wildfires',
    categoryId: 'wildfires',
    date: '2026-12-02T08:00:00Z',
    lat: -25.05,
    lng: 148.22,
    link: 'https://eonet.gsfc.nasa.gov/',
  },
];

export async function fetchNasaEonetEvents(limit = 35) {
  try {
    const { data } = await axios.get(EONET_URL, {
      params: { status: 'open', limit },
      timeout: 8000,
    });

    const parsed = [];
    for (const ev of data.events || []) {
      const geom = ev.geometry?.[ev.geometry.length - 1];
      if (!geom || geom.type !== 'Point' || !Array.isArray(geom.coordinates)) continue;
      const [lng, lat] = geom.coordinates;
      const cat = ev.categories?.[0];
      parsed.push({
        id: ev.id,
        title: ev.title,
        category: cat?.title || 'Natural Event',
        categoryId: cat?.id || 'other',
        date: geom.date || new Date().toISOString(),
        lat,
        lng,
        link: ev.link || 'https://eonet.gsfc.nasa.gov/',
      });
    }

    return {
      isLive: true,
      sourceLabel: 'Live Public API · NASA EONET v3',
      events: parsed,
    };
  } catch {
    return {
      isLive: false,
      sourceLabel: 'Demonstration Event Sample (EONET Offline Fallback)',
      events: FALLBACK_EONET,
    };
  }
}
