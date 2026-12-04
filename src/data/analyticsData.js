// Illustrative Demonstration Visitor & Readership Analytics (22 Arab League Countries Scope)
// Clearly labeled as simulated aggregated regional figures — NO exact GPS coordinates or personal identities.

export const VISITOR_SUMMARY_STATS = {
  '7d': {
    totalVisitors: 1135,
    dailyAvg: 162,
    weeklyVisitors: 1135,
    monthlyVisitors: 4620,
    returningRate: '42%',
  },
  '30d': {
    totalVisitors: 4620,
    dailyAvg: 154,
    weeklyVisitors: 1155,
    monthlyVisitors: 4620,
    returningRate: '45%',
  },
  '90d': {
    totalVisitors: 13480,
    dailyAvg: 149,
    weeklyVisitors: 1090,
    monthlyVisitors: 4493,
    returningRate: '47%',
  },
};

export const REGIONAL_VISITOR_DISTRIBUTION = [
  { country: 'Egypt', regionLabel: 'Cairo, Alexandria & Nile Delta', visitors: 350, lat: 30.04, lng: 31.24, topHazard: 'Heatwaves & Extreme Weather' },
  { country: 'Saudi Arabia', regionLabel: 'Riyadh, Jeddah & Eastern Province', visitors: 245, lat: 24.71, lng: 46.67, topHazard: 'Heatwaves & Floods' },
  { country: 'Morocco', regionLabel: 'Rabat, Casablanca & Atlas Region', visitors: 165, lat: 33.57, lng: -7.59, topHazard: 'Earthquakes & Wildfires' },
  { country: 'United Arab Emirates', regionLabel: 'Abu Dhabi & Dubai Coast', visitors: 140, lat: 25.2, lng: 55.27, topHazard: 'Storms & Heatwaves' },
  { country: 'Jordan', regionLabel: 'Amman & Jordan Valley', visitors: 110, lat: 31.95, lng: 35.93, topHazard: 'Earthquakes & Floods' },
  { country: 'Algeria', regionLabel: 'Algiers & Kabylie', visitors: 95, lat: 36.75, lng: 3.06, topHazard: 'Wildfires & Earthquakes' },
  { country: 'Oman', regionLabel: 'Muscat & Dhofar', visitors: 80, lat: 23.59, lng: 58.38, topHazard: 'Storms & Floods' },
  { country: 'Qatar', regionLabel: 'Doha Peninsula', visitors: 70, lat: 25.29, lng: 51.53, topHazard: 'Heatwaves & Extreme Weather' },
];

export const VISITOR_TIMELINE_SERIES = [
  { period: 'Week 1', visitors: 980, returning: 390 },
  { period: 'Week 2', visitors: 1120, returning: 460 },
  { period: 'Week 3', visitors: 1210, returning: 520 },
  { period: 'Week 4', visitors: 1310, returning: 590 },
];

export const TOP_VIEWED_DASHBOARDS = [
  { name: 'Arab Region Live Map', views: 3680 },
  { name: 'Visitor Weather & Alerts', views: 3120 },
  { name: 'Regional News Desk', views: 2740 },
  { name: '6-Hazard Explorer', views: 2190 },
];

export const TOP_VIEWED_HAZARDS = [
  { category: 'Heatwaves', interest: 28 },
  { category: 'Floods', interest: 22 },
  { category: 'Extreme Weather', interest: 18 },
  { category: 'Earthquakes', interest: 14 },
  { category: 'Storms', interest: 11 },
  { category: 'Wildfires', interest: 7 },
];

export const PUBLISHER_READERSHIP_REGIONS = [
  { region: 'Nile Valley & Red Sea (Egypt, Sudan)', readers: 1920, avgReadTime: '4m 45s' },
  { region: 'Arabian Peninsula (KSA, UAE, Qatar, Oman, Kuwait, Bahrain, Yemen)', readers: 1680, avgReadTime: '5m 02s' },
  { region: 'Maghreb (Morocco, Algeria, Tunisia, Libya, Mauritania)', readers: 1240, avgReadTime: '4m 30s' },
  { region: 'Levant & Mesopotamia (Jordan, Lebanon, Syria, Iraq, Palestine)', readers: 1090, avgReadTime: '4m 55s' },
  { region: 'Horn & Indian Ocean (Somalia, Djibouti, Comoros)', readers: 410, avgReadTime: '4m 10s' },
];
