// Six Active Hazard Categories for CLIMATRUST (Arab World Scope)
// Note: Volcanic eruptions have been intentionally removed from the active hazard system.

export const HAZARD_CATEGORIES = [
  {
    id: 'floods',
    key: 'flood',
    name: 'Floods',
    shortLabel: 'Floods',
    iconName: 'Waves',
    accentColor: '#168C91',
    bgImage: '/images/hazard-flood.jpg',
    description:
      'Monitors Nile, Tigris-Euphrates, Shabelle, and coastal wadi flash-flood corridors across the Arab region using rainfall accumulation and hydrological extent data.',
    monitoringScope: 'River discharge, urban drainage saturation, and wadi flash-flood alerts',
    dataSources: 'Open-Meteo Precipitation, Regional Hydrological Gauges (Demo), Copernicus Flood Feeds',
    safetyGuidance: 'Avoid low-lying wadi crossings and underpasses during heavy convective rainfall alerts.',
    route: '/admin/floods',
  },
  {
    id: 'wildfires',
    key: 'wildfire',
    name: 'Wildfires',
    shortLabel: 'Wildfires',
    iconName: 'Flame',
    accentColor: '#E5A63B',
    bgImage: '/images/hazard-wildfire.jpg',
    description:
      'Tracks thermal hotspots, fire radiative power, and smoke plumes across Maghreb cedar/pine belts and Levant mountain forests.',
    monitoringScope: 'Satellite thermal anomalies, vegetation dryness, and wind-driven spread vectors',
    dataSources: 'NASA EONET Open Feed (Live), NASA FIRMS Proxy Placeholder, Demo VIIRS Hotspots',
    safetyGuidance: 'Report visible forest smoke promptly and adhere to civil defense evacuation corridors.',
    route: '/admin/wildfires',
  },
  {
    id: 'earthquakes',
    key: 'earthquake',
    name: 'Earthquakes',
    shortLabel: 'Earthquakes',
    iconName: 'Activity',
    accentColor: '#dc2626',
    bgImage: '/images/hazard-earthquake.jpg',
    description:
      'Real-time seismic observation across the Atlas Range, Red Sea Rift, Dead Sea Transform, Zagros Belt, and Eastern Mediterranean arcs.',
    monitoringScope: 'Epicenter coordinates, magnitude (M2.5+), focal depth, and coastal tsunami indicators',
    dataSources: 'USGS Real-Time Earthquake GeoJSON Feed (Live, filtered to Arab League region)',
    safetyGuidance: 'Drop, Cover, and Hold On during shaking; move to open ground away from unstable facades.',
    route: '/admin/earthquakes',
  },
  {
    id: 'extreme-weather',
    key: 'weather',
    name: 'Extreme Weather',
    shortLabel: 'Extreme Weather',
    iconName: 'CloudLightning',
    accentColor: '#43A66C',
    bgImage: '/images/hazard-weather.jpg',
    description:
      'Monitors severe convective cloud walls, intense rain squalls, Khamsin/Haboob/Shamal dust storms, and sharp barometric drops.',
    monitoringScope: 'Wind gusts, visibility-reducing dust plumes, and convective storm cells',
    dataSources: 'Open-Meteo Meteorological Forecast API (Live), Regional Weather Advisories',
    safetyGuidance: 'Reduce highway speed during low-visibility dust events and secure loose exterior structures.',
    route: '/admin/extreme-weather',
  },
  {
    id: 'heatwaves',
    key: 'heatwave',
    name: 'Heatwaves',
    shortLabel: 'Heatwaves',
    iconName: 'ThermometerSun',
    accentColor: '#E5A63B',
    bgImage: '/images/hazard-heatwave.jpg',
    description:
      'Analyzes multi-day surface thermal anomalies, arid land heat stress, nighttime urban heat retention, and drought indices across Arab basins.',
    monitoringScope: 'Daytime temperature maxima, wet-bulb heat stress, and 1991–2020 baseline anomalies',
    dataSources: 'Open-Meteo Surface Temperature API (Live), Regional Thermal Climatology (Demo)',
    safetyGuidance: 'Limit midday outdoor labor, maintain hydration, and monitor elderly or vulnerable residents.',
    route: '/admin/heatwaves',
  },
  {
    id: 'storms',
    key: 'storm',
    name: 'Storms',
    shortLabel: 'Storms',
    iconName: 'Wind',
    accentColor: '#168C91',
    bgImage: '/images/hazard-storm.jpg',
    description:
      'Tracks Arabian Sea tropical cyclones impacting Oman and Yemen, Indian Ocean systems near Comoros/Somalia, and Mediterranean Medicane lows.',
    monitoringScope: 'Cyclonic track trajectories, sustained wind speeds, and central pressure drops',
    dataSources: 'NASA EONET Severe Storms (Live), Regional Cyclone Outlooks (Demo)',
    safetyGuidance: 'Follow coastal maritime advisories and prepare emergency supplies ahead of cyclone landfall.',
    route: '/admin/storms',
  },
];

export const HAZARD_BY_ID = Object.fromEntries(HAZARD_CATEGORIES.map((h) => [h.id, h]));
export const HAZARD_BY_KEY = Object.fromEntries(HAZARD_CATEGORIES.map((h) => [h.key, h]));

export function preloadHazardImages() {
  if (typeof window === 'undefined') return;
  HAZARD_CATEGORIES.forEach((h) => {
    const img = new window.Image();
    img.src = h.bgImage;
  });
}
