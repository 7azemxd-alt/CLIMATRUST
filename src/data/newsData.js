// Curated News & Insights editorial content (Demonstration / Editorial Archive)
// Clearly attributed to international public earth-science institutions

export const NEWS_CATEGORIES = [
  'All',
  'Climate Change',
  'Weather and Atmospheric Events',
  'Natural Disasters',
  'Earth and Environment',
  'Science and Research',
];

export const NEWS_ARTICLES = [
  {
    id: 'global-ocean-heat-record-2026',
    title: 'Global Ocean Heat Content Reaches New Milestone as Atmospheric Rivers Intensify',
    category: 'Climate Change',
    section: 'climate',
    featured: true,
    breaking: false,
    publisher: 'CLIMATRUST Earth Desk (Synthesizing NOAA & Copernicus Briefings)',
    publishedAt: '2026-12-01T14:30:00Z',
    readTime: '6 min read',
    image: '/images/news-ocean-satellite.svg',
    summary:
      'Satellite altimetry and Argo autonomous float arrays confirm elevated upper-ocean thermal energy across the North Atlantic and Western Pacific, driving stronger winter moisture plumes.',
    sourceName: 'Copernicus Marine & NOAA NCEI',
    sourceUrl: 'https://marine.copernicus.eu/',
    content: [
      'New multi-agency buoy and satellite altimetry composites released this week indicate that upper-ocean heat content between 0 and 700 meters has remained above the 1991–2020 baseline throughout late autumn.',
      'Atmospheric scientists note that warmer sea-surface corridors supply additional latent heat and water vapor to mid-latitude storm tracks, amplifying atmospheric river precipitation events along coastal mountain ranges.',
      'While regional variability persists under neutral-to-weak ENSO transitions, high-resolution reanalysis models continue to emphasize coastal flood preparedness and early watershed monitoring across vulnerable river basins.',
    ],
  },
  {
    id: 'north-atlantic-extratropical-cyclone',
    title: 'Rapidly Deepening North Atlantic Low Brings Coastal Gale Warnings Across Western Europe',
    category: 'Weather and Atmospheric Events',
    section: 'weather',
    featured: false,
    breaking: true,
    publisher: 'MetOps European Wire',
    publishedAt: '2026-12-02T09:15:00Z',
    readTime: '4 min read',
    image: '/images/news-cyclone-storm.svg',
    summary:
      'National meteorological services issued amber wind and coastal surge advisories as a fast-moving baroclinic low crosses the eastern Atlantic.',
    sourceName: 'ECMWF & MeteoAlarm Public Bulletins',
    sourceUrl: 'https://www.meteoalarm.org/',
    content: [
      'A steep upper-level jet streak has triggered rapid cyclogenesis west of Ireland, dropping central barometric pressure by more than 24 hPa over 24 hours.',
      'Coastal authorities report elevated swell heights and localized power-grid readiness checks across exposed Atlantic headlands, with ferry operators adjusting crossings ahead of peak gusts.',
      'Meteorologists expect the frontal band to weaken as it moves inland over continental Europe within 36 hours.',
    ],
  },
  {
    id: 'ring-of-fire-seismic-swarm-analysis',
    title: 'Subduction Zone Monitoring Expanded After Moderate Pacific Rim Seismic Sequence',
    category: 'Natural Disasters',
    section: 'disasters',
    featured: false,
    breaking: false,
    publisher: 'Global Seismology Digest',
    publishedAt: '2026-11-30T18:45:00Z',
    readTime: '5 min read',
    image: '/images/news-seismic-fault.svg',
    summary:
      'Real-time broadband seismometers tracked a series of offshore M5.1–M6.0 tremors along the western Pacific trench without generating destructive tsunami waves.',
    sourceName: 'USGS Earthquake Hazards Program',
    sourceUrl: 'https://earthquake.usgs.gov/',
    content: [
      'Automated waveform inversions from global seismic networks located the hypocenters at depths between 35 and 62 kilometers, consistent with plate-interface thrust mechanics.',
      'Regional tsunami warning centers evaluated sea-level buoy telemetry within minutes of each event and confirmed no hazardous ocean-wide wave generation.',
      'Seismologists reiterate that earthquake forecasting cannot predict exact event times or magnitudes, underscoring the value of automated early-shake alerts and resilient building codes.',
    ],
  },
  {
    id: 'mediterranean-drought-watershed-recovery',
    title: 'Early Winter Rainfall Offers Partial Relief to Southern European Reservoirs',
    category: 'Earth and Environment',
    section: 'climate',
    featured: false,
    breaking: false,
    publisher: 'HydroWatch International',
    publishedAt: '2026-11-29T11:20:00Z',
    readTime: '5 min read',
    image: '/images/news-watershed.svg',
    summary:
      'Basin-scale soil moisture sensors register improved topsoil infiltration following consecutive frontal systems, though deep aquifers still trail long-term averages.',
    sourceName: 'European Drought Observatory',
    sourceUrl: 'https://edo.jrc.ec.europa.eu/',
    content: [
      'Satellite microwave soil-moisture retrievals show meaningful recovery across Iberian and Italian agricultural belts after prolonged summer deficits.',
      'Hydrologists caution that intense short-duration downpours produce rapid surface runoff rather than steady groundwater recharge, requiring sustained moderate rainfall over the coming winter months.',
    ],
  },
  {
    id: 'sentinel-methane-plume-mapping',
    title: 'Next-Generation Orbital Spectrometers Pinpoint Super-Emitter Methane Plumes in Near-Real Time',
    category: 'Science and Research',
    section: 'space',
    featured: false,
    breaking: false,
    publisher: 'Earth Observation Quarterly',
    publishedAt: '2026-11-28T16:00:00Z',
    readTime: '7 min read',
    image: '/images/news-satellite-orbit.svg',
    summary:
      'Hyperspectral imaging from low-Earth orbit is accelerating verification of industrial and wetland methane fluxes with 30-meter spatial precision.',
    sourceName: 'ESA Earth Observation & NASA EMIT',
    sourceUrl: 'https://earth.esa.int/',
    content: [
      'Combining wide-swath Sentinel-5P Tropomi scans with high-resolution hyperspectral targeters allows environmental analysts to detect and attribute localized greenhouse-gas plumes within hours.',
      'Open-access plume catalogs are enabling energy operators and municipal agencies to prioritize rapid leak mitigation.',
    ],
  },
  {
    id: 'urban-heat-island-nighttime-trends',
    title: 'Nighttime Thermal Retention in Megacities Emerges as Primary Heat-Health Risk Factor',
    category: 'Science and Research',
    section: 'climate',
    featured: false,
    breaking: false,
    publisher: 'Urban Climate Review',
    publishedAt: '2026-11-26T10:10:00Z',
    readTime: '5 min read',
    image: '/images/news-urban-thermal.svg',
    summary:
      'High-density surface temperature mapping reveals how asphalt and concrete canyons delay nocturnal cooling, elevating public-health stress during warm spells.',
    sourceName: 'World Meteorological Organization',
    sourceUrl: 'https://wmo.int/',
    content: [
      'Thermal infrared satellite passes paired with urban mesonet stations show overnight minimum temperatures running 3°C to 5°C warmer in dense city cores than surrounding rural farmland.',
      'Urban planners are expanding reflective cool-roof mandates and tree-canopy corridors to lower nocturnal heat load.',
    ],
  },
  {
    id: 'volcanic-ash-aviation-advisory-protocol',
    title: 'How Global Volcanic Ash Advisory Centers Safeguard Polar and Pacific Flight Corridors',
    category: 'Natural Disasters',
    section: 'disasters',
    featured: false,
    breaking: false,
    publisher: 'GeoHazard Dispatch',
    publishedAt: '2026-11-25T08:00:00Z',
    readTime: '4 min read',
    image: '/images/news-volcano-plume.svg',
    summary:
      'Nine international VAACs coordinate infrared satellite tracking and dispersion modeling whenever explosive eruptions inject silicate ash into cruising altitudes.',
    sourceName: 'ICAO / VAAC Network',
    sourceUrl: 'https://www.icao.int/',
    content: [
      'Silicate ash particles melt inside jet turbines and abrade cockpit windshields, making rapid plume height estimation critical for aviation safety.',
      'Geostationary weather satellites detect thermal anomalies and sulfur-dioxide clouds within minutes of an eruption onset.',
    ],
  },
  {
    id: 'solar-geomagnetic-aurora-watch',
    title: 'Elevated Solar Wind Stream Sparks High-Latitude Aurora Watch and HF Radio Advisory',
    category: 'Science and Research',
    section: 'space',
    featured: false,
    breaking: false,
    publisher: 'Space & Earth Monitor',
    publishedAt: '2026-12-01T21:00:00Z',
    readTime: '3 min read',
    image: '/images/news-aurora-space.svg',
    summary:
      'A coronal hole high-speed solar wind stream is coupling with Earth’s magnetosphere, producing G1–G2 geomagnetic activity and vivid polar auroras.',
    sourceName: 'NOAA Space Weather Prediction Center',
    sourceUrl: 'https://www.swpc.noaa.gov/',
    content: [
      'Space weather forecasters recorded solar wind speeds climbing past 620 km/s at the L1 Lagrange point.',
      'Minor high-frequency radio absorption may occur across polar aviation routes, while skywatchers across northern latitudes enjoy heightened auroral displays.',
    ],
  },
];

// Chronological 7-Day Historical Timeline (Demonstration Briefing)
export const LAST_7_DAYS_TIMELINE = [
  {
    id: 't-1',
    date: '2026-12-02',
    category: 'Storm',
    region: 'Eastern North Atlantic & Ireland',
    title: 'Deep Atlantic Low Generates 105 km/h Coastal Gusts',
    summary: 'Met Éireann and UK Met Office maintained coastal wind and wave warnings as frontal bands swept eastward.',
    severity: 'warning',
  },
  {
    id: 't-2',
    date: '2026-12-01',
    category: 'Earthquake',
    region: 'Kermadec Trench / South Pacific',
    title: 'M5.8 Offshore Subduction Earthquake Recorded',
    summary: 'USGS verified a 48 km deep tremor; tsunami monitoring buoys confirmed no ocean-wide wave threat.',
    severity: 'info',
  },
  {
    id: 't-3',
    date: '2026-11-30',
    category: 'Volcanic Activity',
    region: 'Kamchatka Peninsula & Sicily',
    title: 'Aviation Orange Advisories Maintained at Active Vents',
    summary: 'Localized steam and intermittent ash emissions up to 4.5 km altitude monitored via geostationary infrared.',
    severity: 'warning',
  },
  {
    id: 't-4',
    date: '2026-11-29',
    category: 'Flood',
    region: 'Malay Peninsula & Sumatra Littoral',
    title: 'Northeast Monsoon Heavy Rain Triggers Localized Basin Flooding',
    summary: '24-hour accumulations exceeded 140 mm in coastal districts; municipal drainage and flood shelters activated.',
    severity: 'critical',
  },
  {
    id: 't-5',
    date: '2026-11-28',
    category: 'Wildfire',
    region: 'Interior Queensland & Western Cape',
    title: 'Dry Grass & Brush Fire Hotspots Tracked via VIIRS',
    summary: 'Moderate-to-high Fire Radiative Power clusters detected under gusty afternoon conditions; containment crews deployed.',
    severity: 'warning',
  },
  {
    id: 't-6',
    date: '2026-11-27',
    category: 'Heatwave',
    region: 'Northern Argentina & Paraguay',
    title: 'Early-Season Warm Anomaly Pushes Maximums Above 39°C',
    summary: 'Sustained subtropical ridging drove +6°C daytime anomalies across inland plains before a weak cold front arrived.',
    severity: 'warning',
  },
  {
    id: 't-7',
    date: '2026-11-26',
    category: 'Climate Announcement',
    region: 'Geneva / Global',
    title: 'WMO Releases Provisional State of the Global Climate Briefing',
    summary: 'Updated synthesis highlights ocean heat storage, cryosphere melt indicators, and expanding early-warning coverage.',
    severity: 'normal',
  },
];

// Next 7 Days Official-Style Meteorological Outlooks (NO earthquake/volcano predictions!)
export const NEXT_7_DAYS_OUTLOOK = [
  {
    id: 'o-1',
    type: 'Temperature Forecast',
    region: 'Northern & Central Europe',
    horizon: 'Days 1–5',
    level: 'Advisory',
    summary:
      'Maritime airflow brings near-normal coastal temperatures (5°C to 11°C), transitioning to sharp overnight frost (-4°C) across eastern valleys by day 5.',
    authority: 'ECMWF / EUMETNET Outlook',
  },
  {
    id: 'o-2',
    type: 'Rainfall Forecast',
    region: 'Pacific Northwest & British Columbia',
    horizon: 'Days 2–6',
    level: 'Warning',
    summary:
      'Successive Pacific moisture plumes are forecast to deliver 80–150 mm of coastal and orographic precipitation, raising minor river-crest risks.',
    authority: 'NOAA / Environment Canada',
  },
  {
    id: 'o-3',
    type: 'Storm Outlook',
    region: 'Bay of Bengal & Equatorial Indian Ocean',
    horizon: 'Days 3–7',
    level: 'Watch',
    summary:
      'Ensemble models indicate a 40% probability of low-pressure organization along the southern monsoon trough; coastal squalls possible.',
    authority: 'IMD / RSMC New Delhi',
  },
  {
    id: 'o-4',
    type: 'Heatwave Outlook',
    region: 'Central Australia & Interior South America',
    horizon: 'Days 1–7',
    level: 'Advisory',
    summary:
      'Persistent upper-level high pressure supports daytime highs 4°C–7°C above seasonal norms, elevating afternoon heat-stress indices.',
    authority: 'BoM / SMN Outlooks',
  },
];

export const WEEKLY_REPORTS = [
  {
    id: 'wr-2026-w49',
    week: 'Week 49 · Nov 26 – Dec 02, 2026',
    title: 'Global Multi-Hazard Synthesis: Winter Storm Tracks, Monsoon Rainfall & Ocean Heat',
    highlights: [
      '42 active natural hazard events monitored across 6 continents.',
      'North Atlantic jet stream amplification driving rapid cyclogenesis.',
      'No anomalous seismic-tsunami coupling observed during Pacific Ring tremors.',
      'Southern Hemisphere early-summer heatwatch expanding across interior basins.',
    ],
    editor: 'CLIMATRUST Editorial & Science Board',
  },
  {
    id: 'wr-2026-w48',
    week: 'Week 48 · Nov 19 – Nov 25, 2026',
    title: 'Late-Autumn Hydrological Update & Cryosphere Freeze-Up Pace',
    highlights: [
      'Arctic sea-ice extent tracking near lower decile along Barents-Kara sector.',
      'Western Mediterranean basins recorded beneficial 45–80 mm rainfall totals.',
      'Southern California Santa Ana wind corridors returned to seasonal baseline.',
    ],
    editor: 'CLIMATRUST Editorial & Science Board',
  },
];
