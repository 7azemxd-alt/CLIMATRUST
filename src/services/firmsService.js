import { DEMO_WILDFIRE_HOTSPOTS } from '../data/hazardsData';
import { fetchNasaEonetEvents } from './eonetService';

export const FIRMS_INTEGRATION_CONFIG = {
  provider: 'NASA LANCE FIRMS (MODIS / VIIRS — Arab League Region)',
  requiresSecretKey: true,
  proxyPlaceholderEndpoint: '/api/proxy/nasa-firms',
  documentationUrl: 'https://firms.modaps.eosdis.nasa.gov/api/area/',
};

export async function fetchWildfireIntelligence() {
  const eonet = await fetchNasaEonetEvents(60);
  const eonetWildfires = eonet.events
    .filter((e) => e.categoryId === 'wildfires')
    .map((e, idx) => ({
      id: e.id || `EONET-FIRE-${idx}`,
      name: e.title,
      country: e.country || 'Arab Region',
      lat: e.lat,
      lng: e.lng,
      frpMw: null,
      confidence: 'Verified Natural Event',
      satellite: 'NASA EONET Open Feed',
      detectedAt: e.date,
      severity: 'warning',
      isLiveEonet: true,
    }));

  return {
    firmsProxyConfigured: false,
    eonetLiveCount: eonetWildfires.length,
    eonetIsLive: eonet.isLive,
    hotspots: [
      ...eonetWildfires,
      ...DEMO_WILDFIRE_HOTSPOTS.map((d) => ({ ...d, isLiveEonet: false })),
    ],
  };
}
