import { DEMO_WILDFIRE_HOTSPOTS } from '../data/hazardsData';
import { fetchNasaEonetEvents } from './eonetService';

/**
 * NASA FIRMS Integration Placeholder
 * ----------------------------------
 * NASA FIRMS API (https://firms.modaps.eosdis.nasa.gov/api/) requires a private MAP_KEY.
 * Per frontend security requirements, private API keys MUST NOT be embedded in client code.
 *
 * Production integration path:
 *   1. Deploy a thin backend proxy endpoint (e.g., GET /api/proxy/firms?area=world&days=1)
 *      that injects process.env.NASA_FIRMS_MAP_KEY server-side.
 *   2. Point `FIRMS_PROXY_ENDPOINT` below to that proxy URL.
 *
 * Current Frontend-Only Behavior:
 *   Combines live open-access NASA EONET wildfire detections (no key required)
 *   with clearly labeled Demonstration VIIRS/MODIS hotspot telemetry.
 */
export const FIRMS_INTEGRATION_CONFIG = {
  provider: 'NASA LANCE FIRMS (MODIS / VIIRS)',
  requiresSecretKey: true,
  proxyPlaceholderEndpoint: '/api/proxy/nasa-firms',
  documentationUrl: 'https://firms.modaps.eosdis.nasa.gov/api/area/',
};

export async function fetchWildfireIntelligence() {
  const eonet = await fetchNasaEonetEvents(40);
  const eonetWildfires = eonet.events
    .filter((e) => e.categoryId === 'wildfires')
    .map((e, idx) => ({
      id: e.id || `EONET-FIRE-${idx}`,
      name: e.title,
      country: 'NASA EONET Global Track',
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
