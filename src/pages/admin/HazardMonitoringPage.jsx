import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Waves, Flame, Activity, CloudLightning, ThermometerSun, Wind, ArrowRight } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import HazardExplorer from '../../components/common/HazardExplorer';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import {
  DEMO_FLOOD_EVENTS,
  DEMO_WILDFIRE_HOTSPOTS,
  DEMO_EXTREME_WEATHER,
  DEMO_HEATWAVES,
  DEMO_STORMS,
} from '../../data/hazardsData';

const MODULES = [
  {
    to: '/admin/floods',
    title: 'Flood Monitoring',
    icon: Waves,
    color: '#168C91',
    count: DEMO_FLOOD_EVENTS.length,
    isLive: false,
    summary: 'Nile, Shabelle, and coastal wadi river levels, 24h rainfall totals, and flood extent.',
  },
  {
    to: '/admin/wildfires',
    title: 'Wildfire Monitoring',
    icon: Flame,
    color: '#E5A63B',
    count: DEMO_WILDFIRE_HOTSPOTS.length,
    isLive: true,
    summary: 'Maghreb & Levant active fire tracking via NASA EONET + NASA FIRMS placeholder.',
  },
  {
    to: '/admin/earthquakes',
    title: 'Earthquake Monitoring',
    icon: Activity,
    color: '#dc2626',
    count: 'Live Regional Feed',
    isLive: true,
    summary: 'USGS seismic events filtered to Atlas, Red Sea Rift, Dead Sea, and Zagros zones.',
  },
  {
    to: '/admin/extreme-weather',
    title: 'Extreme Weather',
    icon: CloudLightning,
    color: '#43A66C',
    count: DEMO_EXTREME_WEATHER.length,
    isLive: false,
    summary: 'Shamal & Khamsin dust corridors, convective squalls, and wind anomalies.',
  },
  {
    to: '/admin/heatwaves',
    title: 'Heatwaves',
    icon: ThermometerSun,
    color: '#E5A63B',
    count: DEMO_HEATWAVES.length,
    isLive: false,
    summary: 'Surface thermal maxima across Gulf & Nile basins vs. 1991–2020 baselines.',
  },
  {
    to: '/admin/storms',
    title: 'Storms',
    icon: Wind,
    color: '#168C91',
    count: DEMO_STORMS.length,
    isLive: false,
    summary: 'Arabian Sea tropical tracks affecting Oman/Yemen and Levantine winter lows.',
  },
];

export default function HazardMonitoringPage() {
  const [activeHazardId, setActiveHazardId] = useState('floods');

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Arab World 6-Hazard Monitoring Hub</h1>
          <p className="admin-page-sub">
            Select any of the six active regional hazard categories to preview live photography, data sources, and open its operational console.
          </p>
        </div>
      </div>

      <div style={{ marginBottom: 22 }}>
        <HazardExplorer
          activeHazardId={activeHazardId}
          onSelectHazard={(h) => setActiveHazardId(h.id)}
          showAdminLinks
          hazardCounts={{
            flood: DEMO_FLOOD_EVENTS.length,
            wildfire: DEMO_WILDFIRE_HOTSPOTS.length,
            earthquake: 'USGS Regional',
            weather: DEMO_EXTREME_WEATHER.length,
            heatwave: DEMO_HEATWAVES.length,
            storm: DEMO_STORMS.length,
          }}
        />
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
                      background: 'var(--ct-surface-soft)',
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
                <p style={{ fontSize: 13.5, color: 'var(--ct-text-muted)', margin: 0, lineHeight: 1.55 }}>{m.summary}</p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--ct-border)' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5 }}>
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
