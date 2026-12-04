import axios from 'axios';
import { isWithinArabWorld, findArabCountryByCoords } from '../data/arabCountries';

const USGS_DAY_URL = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson';
const USGS_WEEK_URL = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_week.geojson';

const FALLBACK_ARAB_EARTHQUAKES = [
  {
    id: 'demo-arab-eq-1',
    magnitude: 4.6,
    place: '32 km SW of Al Hoceima, Rif Belt, Morocco',
    country: 'Morocco',
    time: '2026-12-03T14:20:00Z',
    depthKm: 14.2,
    lat: 35.08,
    lng: -4.15,
    tsunami: false,
    alert: 'green',
    url: 'https://earthquake.usgs.gov/',
  },
  {
    id: 'demo-arab-eq-2',
    magnitude: 4.1,
    place: 'Gulf of Aqaba Rift Zone, Jordan / Egypt',
    country: 'Jordan',
    time: '2026-12-03T08:45:00Z',
    depthKm: 18.0,
    lat: 29.15,
    lng: 34.85,
    tsunami: false,
    alert: 'green',
    url: 'https://earthquake.usgs.gov/',
  },
  {
    id: 'demo-arab-eq-3',
    magnitude: 4.4,
    place: '45 km NE of Tadjoura, Djibouti',
    country: 'Djibouti',
    time: '2026-12-02T22:10:00Z',
    depthKm: 10.5,
    lat: 11.98,
    lng: 43.12,
    tsunami: false,
    alert: 'green',
    url: 'https://earthquake.usgs.gov/',
  },
  {
    id: 'demo-arab-eq-4',
    magnitude: 4.8,
    place: 'Zagros Foothills, Halabja Border Region, Iraq',
    country: 'Iraq',
    time: '2026-12-02T11:30:00Z',
    depthKm: 24.4,
    lat: 35.18,
    lng: 45.98,
    tsunami: false,
    alert: 'green',
    url: 'https://earthquake.usgs.gov/',
  },
];

export async function fetchUsgsEarthquakes(feed = 'week') {
  const url = feed === 'day' ? USGS_DAY_URL : USGS_WEEK_URL;
  try {
    const { data } = await axios.get(url, { timeout: 8000 });
    const regionalEvents = [];

    for (const f of data.features || []) {
      const [lng, lat, depth] = f.geometry?.coordinates || [null, null, 0];
      if (!isWithinArabWorld(lat, lng)) continue;
      const countryObj = findArabCountryByCoords(lat, lng);
      const mag = Number((f.properties?.mag ?? 0).toFixed(1));
      regionalEvents.push({
        id: f.id,
        magnitude: mag,
        place: f.properties?.place || 'Arab Region Seismic Zone',
        country: countryObj?.name || 'Arab Region',
        time: new Date(f.properties?.time || Date.now()).toISOString(),
        depthKm: Number((depth ?? 0).toFixed(1)),
        lat,
        lng,
        tsunami: Boolean(f.properties?.tsunami),
        alert: f.properties?.alert || (mag >= 5.5 ? 'orange' : mag >= 4.5 ? 'yellow' : 'green'),
        url: f.properties?.url || 'https://earthquake.usgs.gov/',
      });
    }

    return {
      isLive: true,
      sourceLabel: 'Live Public API · USGS GeoJSON (Arab Region Filtered)',
      events: regionalEvents,
    };
  } catch {
    return {
      isLive: false,
      sourceLabel: 'Demonstration Arab Seismic Sample (USGS Offline Fallback)',
      events: FALLBACK_ARAB_EARTHQUAKES,
    };
  }
}
