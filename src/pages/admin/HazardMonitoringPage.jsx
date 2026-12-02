import React from 'react';
import { Link } from 'react-router-dom';
import { Waves, Flame, Activity, CloudLightning, ThermometerSun, Wind, Mountain, ArrowRight } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import {
  DEMO_FLOOD_EVENTS,
  DEMO_WILDFIRE_HOTSPOTS,
  DEMO_EXTREME_WEATHER,
  DEMO_HEATWAVES,
  DEMO_STORMS,
  DEMO_VOLCANOES,
} from '../../data/hazardsData';

const MODULES = [
  {
    to: '/admin/floods',
    title: 'Flood Monitoring',
    icon: Waves,
    color: '#38bdf8',
    count: DEMO_FLOOD_EVENTS.length,
    isLive: false,
    summary: 'River levels, 24h basin rainfall totals, flood extent (km²), and historical comparisons.',
  },
  {
    to: '/admin/wildfires',
    title: 'Wildfire Monitoring',
    icon: Flame,
    color: '#f97316',
    count: DEMO_WILDFIRE_HOTSPOTS.length,
    isLive: true,
    summary: 'Live NASA EONET wildfire tracks paired with NASA FIRMS thermal hotspot placeholder.',
  },
  {
    to: '/admin/earthquakes',
    title: 'Earthquake Monitoring',
    icon: Activity,
    color: '#ef4444',
    count: 'Live Feed',
    isLive: true,
    summary: 'Real-time USGS GeoJSON epicenters, magnitudes, depths, and tsunami alerts.',
  },
  {
    to: '/admin/extreme-weather',
    title: 'Extreme Weather',
    icon: CloudLightning,
    color: '#a855f7',
    count: DEMO_EXTREME_WEATHER.length,
    isLive: false,
    summary: 'Temperature anomalies, severe convective winds, and atmospheric river corridors.',
  },
  {
    to: '/admin/heatwaves',
    title: 'Heatwaves',
    icon: ThermometerSun,
    color: '#f59e0b',
    count: DEMO_HEATWAVES.length,
    isLive: false,
    summary: 'Peak surface temperatures, heatwave durations, and 1991–2020 baseline comparisons.',
  },
  {
    to: '/admin/storms',
    title: 'Storms & Cyclones',
    icon: Wind,
    color: '#06b6d4',
    count: DEMO_STORMS.length,
    isLive: false,
    summary: 'Storm track vectors, central barometric pressure, wind speed, and official outlooks.',
  },
  {
    to: '/admin/volcanoes',
    title: 'Volcanic Activity',
    icon: Mountain,
    color: '#fb7185',
    count: DEMO_VOLCANOES.length,
    isLive: false,
    summary: 'Global volcano locations, aviation alert levels, and eruption activity logs.',
  },
];

export default function HazardMonitoringPage() {
  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Multi-Hazard Monitoring Hub</h1>
          <p className="admin-page-sub">
            Select a dedicated hazard monitoring domain to inspect maps, telemetry tables, filters, and trend charts.
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
        {MODULES.map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.to} className="admin-panel" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 10,
                      background: 'rgba(255,255,255,0.05)',
                      display: 'grid',
                      placeItems: 'center',
                      color: m.color,
                    }}
                  >
                    <Icon size={22} />
                  </div>
                  <DataSourceBadge isLive={m.isLive} label={m.isLive ? 'Live API + Demo' : 'Demonstration Data'} />
                </div>
                <h2 style={{ fontSize: 18, margin: '0 0 6px' }}>{m.title}</h2>
                <p style={{ fontSize: 13.5, color: '#9cb2d3', margin: 0, lineHeight: 1.55 }}>{m.summary}</p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid #1e2d4a' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: '#cbd5e1' }}>
                  Tracked: <strong>{m.count}</strong>
                </span>
                <Link to={m.to} className="a-btn a-btn--cyan">
                  <span>Open Console</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </AdminLayout>
  );
}
