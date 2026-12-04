// Curated Regional Environmental News & Briefings (22 Arab League Countries)
// Clearly attributed; volcanic eruptions are excluded from active hazard categories.

export const NEWS_CATEGORIES = [
  'All',
  'Floods',
  'Wildfires',
  'Earthquakes',
  'Extreme Weather',
  'Heatwaves',
  'Storms',
  'Climate Change',
  'Environmental Research',
  'Satellite Discoveries',
  'Early Warning Announcements',
];

export const NEWS_ARTICLES = [
  {
    id: 'arab-sea-moisture-plume-2026',
    title: 'Arabian Sea Tropical Moisture Plume Prompts Early Wadi Readiness Across Oman and Yemen',
    category: 'Storms',
    country: 'Oman',
    affectedRegion: 'Dhofar & Al Mahrah Coastlines',
    section: 'storms',
    featured: true,
    breaking: true,
    publisher: 'CLIMATRUST Arab Peninsula Desk',
    publishedAt: '2026-12-04T09:30:00Z',
    readTime: '5 min read',
    image: '/images/hazard-storm.jpg',
    summary:
      'Geostationary satellite loops and coastal barometers track organized tropical convection approaching southern Oman and eastern Yemen.',
    sourceName: 'Oman Meteorology / NCMS',
    sourceUrl: 'https://www.met.gov.om/',
    content: [
      'Regional meteorological authorities across Dhofar and eastern Yemen issued precautionary maritime swell and coastal rainfall advisories as an organized low-pressure system tracked west-northwest across the Arabian Sea.',
      'High-resolution satellite water-vapor channels show deep convective bands capable of generating rapid runoff along dry mountain wadis, underscoring the importance of early highway crossing closures.',
      'Civil defense units remain on heightened readiness while updated ensemble tracks are monitored every six hours.',
    ],
  },
  {
    id: 'nile-basin-hydrology-watch',
    title: 'Blue Nile & Upper Egypt Catchments Register Elevated Seasonal Runoff Indicators',
    category: 'Floods',
    country: 'Sudan',
    affectedRegion: 'Khartoum & Blue Nile Corridor',
    section: 'floods',
    featured: false,
    breaking: false,
    publisher: 'Nile Hydrology Digest',
    publishedAt: '2026-12-03T15:15:00Z',
    readTime: '4 min read',
    image: '/images/hazard-flood.jpg',
    summary:
      'Hydrological station monitoring highlights steady water-level elevation along vulnerable riverbanks and Red Sea coastal drainage basins.',
    sourceName: 'Nile Basin Monitoring Initiative',
    sourceUrl: 'https://www.nilebasin.org/',
    content: [
      'River gauge telemetry along the Blue Nile corridor indicates sustained late-season flow, prompting municipal embankments and drainage inspections in low-lying agricultural districts.',
      'In Upper Egypt and along the Red Sea escarpment, flash-flood alert corridors remain actively monitored ahead of passing convective troughs.',
    ],
  },
  {
    id: 'maghreb-wildfire-resilience',
    title: 'High-Resolution Satellite Thermal Scans Aid Wildfire Containment in Maghreb Mountain Forests',
    category: 'Wildfires',
    country: 'Algeria',
    affectedRegion: 'Kabylie & Rif Mountain Ranges',
    section: 'wildfires',
    featured: false,
    breaking: false,
    publisher: 'Maghreb Environmental Network',
    publishedAt: '2026-12-02T14:40:00Z',
    readTime: '5 min read',
    image: '/images/hazard-wildfire.jpg',
    summary:
      'Forestry teams across northern Algeria, Morocco, and Tunisia combine VIIRS nighttime thermal passes with wind-corridor forecasts to protect cedar habitats.',
    sourceName: 'Mediterranean Forestry Observatory',
    sourceUrl: 'https://eonet.gsfc.nasa.gov/',
    content: [
      'Dry downslope winds across the Tell Atlas and Rif corridors increase brushfire spread potential during afternoon low-humidity windows.',
      'Near-real-time satellite thermal detections help ground crews pinpoint emerging hotspots within hours of ignition.',
    ],
  },
  {
    id: 'atlas-dead-sea-seismic-monitoring',
    title: 'Expanded Broadband Seismic Telemetry Strengthens Monitoring Along Atlas and Dead Sea Faults',
    category: 'Earthquakes',
    country: 'Morocco',
    affectedRegion: 'Rif & Atlas Seismic Belt',
    section: 'earthquakes',
    featured: false,
    breaking: false,
    publisher: 'Arab Geoscience Wire',
    publishedAt: '2026-12-01T18:20:00Z',
    readTime: '6 min read',
    image: '/images/hazard-earthquake.jpg',
    summary:
      'Regional seismic networks integrating USGS feeds continue tracking minor-to-moderate tectonic adjustments across North Africa and the Levant rift.',
    sourceName: 'USGS & Regional Seismic Networks',
    sourceUrl: 'https://earthquake.usgs.gov/',
    content: [
      'Continuous waveform analysis across northern Morocco, the Gulf of Aqaba, and the Zagros foothills provides rapid epicenter and focal-depth confirmation within minutes of any tremor.',
      'Geophysicists emphasize that while earthquakes cannot be predicted ahead of time, rapid automated reporting and resilient infrastructure markedly reduce community risk.',
    ],
  },
  {
    id: 'shamal-khamsin-dust-forecasting',
    title: 'Mesopotamian & Western Desert Dust Corridor Tracking Enhances Aviation and Health Alerts',
    category: 'Extreme Weather',
    country: 'Iraq',
    affectedRegion: 'Tigris-Euphrates & Western Desert',
    section: 'weather',
    featured: false,
    breaking: false,
    publisher: 'Levant & Gulf Met Desk',
    publishedAt: '2026-11-30T11:00:00Z',
    readTime: '4 min read',
    image: '/images/hazard-weather.jpg',
    summary:
      'Copernicus CAMS aerosol forecasts paired with regional anemometers deliver 48-hour visibility warnings for Shamal and Khamsin dust plumes.',
    sourceName: 'Copernicus CAMS & WMO Sand/Dust Center',
    sourceUrl: 'https://atmosphere.copernicus.eu/',
    content: [
      'Suspended desert particulates (PM10 and PM2.5) frequently reduce visibility and air quality across Iraq, Kuwait, Saudi Arabia, and Egypt during steep pressure-gradient transitions.',
      'Early dust advisories allow schools, outdoor workers, and hospitals to prepare respiratory safeguards in advance.',
    ],
  },
  {
    id: 'arab-urban-heat-adaptation',
    title: 'Managing Extreme Heatwaves Across Gulf and Nile Valley Cities Through Early Thermal Warnings',
    category: 'Heatwaves',
    country: 'Egypt',
    affectedRegion: 'Cairo, Basra, Kuwait City & Riyadh',
    section: 'heatwaves',
    featured: false,
    breaking: false,
    publisher: 'CLIMATRUST Climate Research',
    publishedAt: '2026-11-28T13:15:00Z',
    readTime: '6 min read',
    image: '/images/hazard-heatwave.jpg',
    summary:
      'Thermal mapping across Arab metropolitan centers highlights the role of shaded green corridors and nighttime cooling indices in protecting public health.',
    sourceName: 'Arab Regional Climate Center',
    sourceUrl: 'https://wmo.int/',
    content: [
      'Multi-year temperature datasets show nocturnal minimum temperatures rising faster than daytime highs in dense urban cores from Cairo to Basra and Kuwait City.',
      'Municipal heat action plans increasingly pair real-time heat-index alerts with cool-pavement pilots and urban tree-canopy expansion.',
    ],
  },
];

// Chronological 7-Day Regional Timeline (Strictly 6 Active Hazards + Climate Updates — NO Volcanoes)
export const LAST_7_DAYS_TIMELINE = [
  {
    id: 't-arab-1',
    date: '2026-12-04',
    category: 'Storms',
    region: 'Dhofar Coast, Oman & Yemen',
    title: 'Arabian Sea Tropical Low Triggers Coastal Swell Advisory',
    summary: 'Organized moisture bands approached southern Oman and eastern Yemen with 84 km/h gusts offshore.',
    severity: 'warning',
  },
  {
    id: 't-arab-2',
    date: '2026-12-03',
    category: 'Earthquakes',
    region: 'Rif Belt, Morocco & Gulf of Aqaba, Jordan',
    title: 'Moderate Regional Tectonic Tremors Verified via USGS',
    summary: 'Routine M4.1–M4.6 tremors recorded at shallow crustal depths; no structural damage reported.',
    severity: 'info',
  },
  {
    id: 't-arab-3',
    date: '2026-12-02',
    category: 'Extreme Weather',
    region: 'Central & Southern Iraq',
    title: 'Shamal Dust Plume Lowers Highway Visibility',
    summary: 'Gusts near 88 km/h lifted topsoil across Mesopotamian plains before clearing overnight.',
    severity: 'warning',
  },
  {
    id: 't-arab-4',
    date: '2026-12-01',
    category: 'Floods',
    region: 'Khartoum & Blue Nile Basin, Sudan',
    title: 'Riverbank Saturation Watch Maintained',
    summary: 'Regional water monitors reported sustained floodplain elevation requiring levee inspections.',
    severity: 'critical',
  },
  {
    id: 't-arab-5',
    date: '2026-11-30',
    category: 'Wildfires',
    region: 'Kabylie Region, Algeria',
    title: 'VIIRS Nighttime Passes Track Localized Brush Hotspots',
    summary: 'Forestry containment teams responded rapidly under moderate coastal winds.',
    severity: 'warning',
  },
  {
    id: 't-arab-6',
    date: '2026-11-29',
    category: 'Heatwaves',
    region: 'Basra & Kuwait Interior',
    title: 'Warm Subtropical Ridge Drives +5°C Daytime Anomalies',
    summary: 'Early-winter afternoon warmth persisted across northern Gulf lowlands before cooling front arrived.',
    severity: 'normal',
  },
];

// Next 7 Days Meteorological Outlooks (Arab League Region — NO earthquake predictions)
export const NEXT_7_DAYS_OUTLOOK = [
  {
    id: 'o-arab-1',
    type: 'Storm Outlook',
    region: 'Oman (Dhofar) & Eastern Yemen',
    horizon: 'Days 1–4',
    level: 'Warning',
    summary:
      'Coastal rain bands (40–90 mm) and rough Arabian Sea swells expected; monitor official wadi safety bulletins.',
    authority: 'Oman Meteorology / Regional Advisory',
  },
  {
    id: 'o-arab-2',
    type: 'Extreme Weather Outlook',
    region: 'Egypt, Jordan & Northern Saudi Arabia',
    horizon: 'Days 2–5',
    level: 'Advisory',
    summary:
      'Passing Mediterranean frontal trough brings brisk winds, localized dust haze, and scattered coastal showers from Alexandria to Beirut.',
    authority: 'EMA / Regional Met Services',
  },
  {
    id: 'o-arab-3',
    type: 'Rainfall Outlook',
    region: 'Northern Morocco, Algeria & Tunisia',
    horizon: 'Days 3–7',
    level: 'Advisory',
    summary:
      'Beneficial winter Atlantic moisture expected across Atlas catchments, easing early-winter soil dryness.',
    authority: 'Maghreb Meteorological Outlook',
  },
  {
    id: 'o-arab-4',
    type: 'Temperature Outlook',
    region: 'Gulf States & Nile Valley',
    horizon: 'Days 1–7',
    level: 'Normal',
    summary:
      'Mild daytime temperatures (22°C–28°C) and cool desert nights (10°C–15°C) across Cairo, Riyadh, Doha, and Abu Dhabi.',
    authority: 'Open-Meteo Regional Ensemble',
  },
];

export const WEEKLY_REPORTS = [
  {
    id: 'wr-arab-2026-w49',
    week: 'Week 49 · Nov 28 – Dec 04, 2026',
    title: 'Arab League Multi-Hazard Synthesis: Arabian Sea Moisture, Levant Storms & Maghreb Fire Watch',
    highlights: [
      '22 Arab League member countries actively monitored across 6 primary hazard domains.',
      'Arabian Sea tropical system near Dhofar remains the primary coastal rainfall focus.',
      'Maghreb and Levant wildfire risk easing gradually with incoming December Mediterranean moisture.',
      'Minor seismic adjustments in Morocco, Jordan, and Djibouti logged normally without tsunami risk.',
    ],
    editor: 'CLIMATRUST Regional Editorial Board',
  },
];
