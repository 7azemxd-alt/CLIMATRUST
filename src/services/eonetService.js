import axios from 'axios';
import { isWithinArabWorld, findArabCountryByCoords } from '../data/arabCountries';

const EONET_URL = 'https://eonet.gsfc.nasa.gov/api/v3/events';

const FALLBACK_ARAB_EONET = [
  {
    id: 'EONET-ARAB-1',
    title: 'Arabian Sea Tropical Disturbance near Dhofar Coast',
    category: 'Severe Storms',
    categoryId: 'severeStorms',
    country: 'Oman',
    date: '2026-12-03T12:00:00Z',
    lat: 17.02,
    lng: 54.09,
    link: 'https://eonet.gsfc.nasa.gov/',
  },
  {
    id: 'EONET-ARAB-2',
    title: 'Kabylie Mountain Brushfire Thermal Cluster',
    category: 'Wildfires',
    categoryId: 'wildfires',
    country: 'Algeria',
    date: '2026-12-02T15:00:00Z',
    lat: 36.71,
    lng: 4.05,
    link: 'https://eonet.gsfc.nasa.gov/',
  },
];

export async function fetchNasaEonetEvents(limit = 60) {
  try {
    const { data } = await axios.get(EONET_URL, {
      params: { status: 'open', limit },
      timeout: 8000,
    });

    const parsed = [];
    for (const ev of data.events || []) {
      const cat = ev.categories?.[0];
      // Strictly exclude volcanoes per CLIMATRUST regional scope
      if (cat?.id === 'volcanoes') continue;
      const geom = ev.geometry?.[ev.geometry.length - 1];
      if (!geom || geom.type !== 'Point' || !Array.isArray(geom.coordinates)) continue;
      const [lng, lat] = geom.coordinates;
      if (!isWithinArabWorld(lat, lng)) continue;

      const countryObj = findArabCountryByCoords(lat, lng);
      parsed.push({
        id: ev.id,
        title: ev.title,
        category: cat?.title || 'Natural Event',
        categoryId: cat?.id || 'other',
        country: countryObj?.name || 'Arab Region',
        date: geom.date || new Date().toISOString(),
        lat,
        lng,
        link: ev.link || 'https://eonet.gsfc.nasa.gov/',
      });
    }

    return {
      isLive: true,
      sourceLabel: 'Live Public API · NASA EONET v3 (Arab League Region)',
      events: parsed,
    };
  } catch {
    return {
      isLive: false,
      sourceLabel: 'Demonstration Event Sample (EONET Offline Fallback)',
      events: FALLBACK_ARAB_EONET,
    };
  }
}
