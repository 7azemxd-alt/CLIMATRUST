// Illustrative Demonstration Visitor & Readership Analytics
// Clearly labeled as simulated aggregated regional figures — NO exact GPS coordinates or personal identities are ever collected or displayed.

export const VISITOR_SUMMARY_STATS = {
  '7d': {
    totalVisitors: 1135,
    dailyAvg: 162,
    weeklyVisitors: 1135,
    monthlyVisitors: 4620,
    returningRate: '41%',
  },
  '30d': {
    totalVisitors: 4620,
    dailyAvg: 154,
    weeklyVisitors: 1155,
    monthlyVisitors: 4620,
    returningRate: '44%',
  },
  '90d': {
    totalVisitors: 13480,
    dailyAvg: 149,
    weeklyVisitors: 1090,
    monthlyVisitors: 4493,
    returningRate: '46%',
  },
};

export const REGIONAL_VISITOR_DISTRIBUTION = [
  { country: 'Egypt', regionLabel: 'Cairo & Nile Delta Region', visitors: 350, lat: 30.04, lng: 31.24, topHazard: 'Heatwaves & Air Quality' },
  { country: 'United States', regionLabel: 'North America Regional Hubs', visitors: 220, lat: 38.9, lng: -97.0, topHazard: 'Severe Weather & Wildfires' },
  { country: 'United Kingdom', regionLabel: 'British Isles', visitors: 140, lat: 53.5, lng: -2.2, topHazard: 'Storms & Floods' },
  { country: 'Germany', regionLabel: 'Central Europe', visitors: 110, lat: 51.1, lng: 10.4, topHazard: 'Extreme Weather' },
  { country: 'Japan', regionLabel: 'Japanese Archipelago', visitors: 95, lat: 36.2, lng: 138.2, topHazard: 'Earthquakes & Typhoons' },
  { country: 'Brazil', regionLabel: 'South America Atlantic', visitors: 85, lat: -14.2, lng: -51.9, topHazard: 'Wildfires & Rainfall' },
  { country: 'Australia', regionLabel: 'Oceania', visitors: 75, lat: -25.3, lng: 133.8, topHazard: 'Wildfires & Heatwaves' },
  { country: 'Kenya', regionLabel: 'East African Highlands', visitors: 60, lat: -1.3, lng: 36.8, topHazard: 'Floods & Drought' },
];

export const VISITOR_TIMELINE_SERIES = [
  { period: 'Week 1', visitors: 980, returning: 390 },
  { period: 'Week 2', visitors: 1120, returning: 460 },
  { period: 'Week 3', visitors: 1210, returning: 520 },
  { period: 'Week 4', visitors: 1310, returning: 590 },
];

export const TOP_VIEWED_DASHBOARDS = [
  { name: 'Visitor Local Weather & Air Quality', views: 3420 },
  { name: 'Environmental News Desk', views: 2890 },
  { name: 'Global Hazard Map (Public View)', views: 1940 },
  { name: '7-Day Regional Outlook', views: 1580 },
];

export const TOP_VIEWED_HAZARDS = [
  { category: 'Extreme Weather & Storms', interest: 34 },
  { category: 'Earthquakes', interest: 24 },
  { category: 'Heatwaves', interest: 19 },
  { category: 'Floods', interest: 14 },
  { category: 'Wildfires', interest: 9 },
];

export const PUBLISHER_READERSHIP_REGIONS = [
  { region: 'Middle East & North Africa', readers: 1840, avgReadTime: '4m 35s' },
  { region: 'Western & Central Europe', readers: 1520, avgReadTime: '5m 10s' },
  { region: 'North America', readers: 1290, avgReadTime: '4m 18s' },
  { region: 'East Asia & Pacific', readers: 980, avgReadTime: '4m 52s' },
  { region: 'Latin America & Africa', readers: 640, avgReadTime: '3m 58s' },
];
