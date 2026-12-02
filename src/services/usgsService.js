import axios from 'axios';

const USGS_DAY_URL = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson';
const USGS_WEEK_URL = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_week.geojson';

const FALLBACK_EARTHQUAKES = [
  {
    id: 'demo-eq-1',
    magnitude: 5.8,
    place: 'Kermadec Islands region, South Pacific',
    time: '2026-12-01T19:42:00Z',
    depthKm: 48.2,
    lat: -29.85,
    lng: -177.12,
    tsunami: false,
    alert: 'green',
    url: 'https://earthquake.usgs.gov/',
  },
  {
    id: 'demo-eq-2',
    magnitude: 5.2,
    place: '84 km ESE of Nemuro, Japan',
    time: '2026-12-02T04:18:00Z',
    depthKm: 39.5,
    lat: 43.05,
    lng: 146.48,
    tsunami: false,
    alert: 'green',
    url: 'https://earthquake.usgs.gov/',
  },
  {
    id: 'demo-eq-3',
    magnitude: 4.9,
    place: '41 km WSW of Coquimbo, Chile',
    time: '2026-12-02T11:05:00Z',
    depthKm: 28.0,
    lat: -30.12,
    lng: -71.75,
    tsunami: false,
    alert: 'green',
    url: 'https://earthquake.usgs.gov/',
  },
  {
    id: 'demo-eq-4',
    magnitude: 4.4,
    place: '62 km NNW of Tobelo, Indonesia',
    time: '2026-12-02T15:28:00Z',
    depthKm: 64.1,
    lat: 2.24,
    lng: 127.78,
    tsunami: false,
    alert: null,
    url: 'https://earthquake.usgs.gov/',
  },
];

export async function fetchUsgsEarthquakes(feed = 'day') {
  const url = feed === 'week' ? USGS_WEEK_URL : USGS_DAY_URL;
  try {
    const { data } = await axios.get(url, { timeout: 8000 });
    const events = (data.features || []).slice(0, 60).map((f) => {
      const [lng, lat, depth] = f.geometry?.coordinates || [0, 0, 0];
      const mag = Number((f.properties?.mag ?? 0).toFixed(1));
      return {
        id: f.id,
        magnitude: mag,
        place: f.properties?.place || 'Unknown seismic zone',
        time: new Date(f.properties?.time || Date.now()).toISOString(),
        depthKm: Number((depth ?? 0).toFixed(1)),
        lat,
        lng,
        tsunami: Boolean(f.properties?.tsunami),
        alert: f.properties?.alert || (mag >= 6 ? 'orange' : mag >= 5 ? 'yellow' : 'green'),
        url: f.properties?.url || 'https://earthquake.usgs.gov/',
      };
    });
    return {
      isLive: true,
      sourceLabel: 'Live Public API · USGS GeoJSON Feed',
      events,
    };
  } catch {
    return {
      isLive: false,
      sourceLabel: 'Demonstration Seismic Sample (USGS Offline Fallback)',
      events: FALLBACK_EARTHQUAKES,
    };
  }
}
