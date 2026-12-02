import React, { useEffect, useMemo, useState } from 'react';
import { Globe, Search, Layers } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import GlobalHazardMap from '../../components/maps/GlobalHazardMap';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import {
  DEMO_FLOOD_EVENTS,
  DEMO_WILDFIRE_HOTSPOTS,
  DEMO_EXTREME_WEATHER,
  DEMO_HEATWAVES,
  DEMO_STORMS,
  DEMO_VOLCANOES,
} from '../../data/hazardsData';
import { fetchUsgsEarthquakes } from '../../services/usgsService';

export default function GlobalMapPage() {
  const [eqState, setEqState] = useState({ isLive: false, events: [] });
  const [enabledLayers, setEnabledLayers] = useState({
    earthquake: true,
    flood: true,
    wildfire: true,
    storm: true,
    heatwave: true,
    weather: true,
    volcano: true,
  });
  const [severityFilter, setSeverityFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetchUsgsEarthquakes('day').then(setEqState);
  }, []);

  const toggleLayer = (key) => {
    setEnabledLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const markers = useMemo(() => {
    const raw = [
      ...eqState.events.slice(0, 30).map((e) => ({
        id: `eq-${e.id}`,
        category: 'earthquake',
        categoryLabel: 'Earthquake',
        title: `M${e.magnitude} — ${e.place}`,
        subtitle: `Depth ${e.depthKm} km`,
        lat: e.lat,
        lng: e.lng,
        severity: e.magnitude >= 5.5 ? 'critical' : e.magnitude >= 4.5 ? 'warning' : 'normal',
        sourceLabel: eqState.isLive ? 'USGS Live' : 'Demo',
      })),
      ...DEMO_FLOOD_EVENTS.map((f) => ({
        id: f.id,
        category: 'flood',
        categoryLabel: 'Flood',
        title: f.name,
        subtitle: `${f.country} · ${f.rainfall24hMm} mm`,
        lat: f.lat,
        lng: f.lng,
        severity: f.severity,
        sourceLabel: 'Demo',
      })),
      ...DEMO_WILDFIRE_HOTSPOTS.map((w) => ({
        id: w.id,
        category: 'wildfire',
        categoryLabel: 'Wildfire',
        title: w.name,
        subtitle: `FRP ${w.frpMw} MW`,
        lat: w.lat,
        lng: w.lng,
        severity: w.severity,
        sourceLabel: 'Demo',
      })),
      ...DEMO_STORMS.map((s) => ({
        id: s.id,
        category: 'storm',
        categoryLabel: 'Storm',
        title: s.name,
        subtitle: `${s.windKmh} km/h · ${s.pressureHpa} hPa`,
        lat: s.lat,
        lng: s.lng,
        severity: s.severity,
        sourceLabel: 'Demo',
      })),
      ...DEMO_HEATWAVES.map((h) => ({
        id: h.id,
        category: 'heatwave',
        categoryLabel: 'Heatwave',
        title: h.region,
        subtitle: `Peak ${h.peakTempC}°C`,
        lat: h.lat,
        lng: h.lng,
        severity: h.severity,
        sourceLabel: 'Demo',
      })),
      ...DEMO_EXTREME_WEATHER.map((x) => ({
        id: x.id,
        category: 'weather',
        categoryLabel: 'Extreme Weather',
        title: x.title,
        subtitle: x.region,
        lat: x.lat,
        lng: x.lng,
        severity: x.severity,
        sourceLabel: 'Demo',
      })),
      ...DEMO_VOLCANOES.map((v) => ({
        id: v.id,
        category: 'volcano',
        categoryLabel: 'Volcano',
        title: v.name,
        subtitle: v.alertLevel,
        lat: v.lat,
        lng: v.lng,
        severity: v.severity,
        sourceLabel: 'Demo',
      })),
    ];

    return raw.filter((m) => {
      if (!enabledLayers[m.category]) return false;
      if (severityFilter !== 'all' && m.severity !== severityFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return m.title.toLowerCase().includes(q) || (m.subtitle || '').toLowerCase().includes(q);
      }
      return true;
    });
  }, [eqState, enabledLayers, severityFilter, search]);

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Global Intelligence Map</h1>
          <p className="admin-page-sub">
            Interactive multi-layer Earth hazard map with live seismic overlay, storm tracks, and satellite imagery toggle.
          </p>
        </div>
        <DataSourceBadge isLive={eqState.isLive} label={eqState.isLive ? 'USGS Earthquakes Live' : 'Demo Layer Mode'} />
      </div>

      <div className="admin-panel">
        <div className="admin-filter-bar">
          <div style={{ position: 'relative', flex: '1 1 240px', maxWidth: 320 }}>
            <Search size={14} style={{ position: 'absolute', left: 10, top: 10, color: '#64748b' }} />
            <input
              type="text"
              className="a-input"
              style={{ width: '100%', paddingLeft: 32 }}
              placeholder="Filter markers by region or title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select className="a-select" value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value)}>
            <option value="all">All Severities</option>
            <option value="critical">Critical Only</option>
            <option value="warning">Warning Only</option>
            <option value="normal">Normal / Advisory</option>
          </select>

          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#8aa0c2' }}>
            <Layers size={14} /> Layers:
          </span>

          {Object.keys(enabledLayers).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => toggleLayer(key)}
              className={`a-btn ${enabledLayers[key] ? 'a-btn--cyan' : ''}`}
              style={{ textTransform: 'capitalize' }}
            >
              {key}
            </button>
          ))}
        </div>

        <GlobalHazardMap
          markers={markers}
          tracks={enabledLayers.storm ? DEMO_STORMS.map((s) => ({ id: s.id, positions: s.track, color: '#06b6d4' })) : []}
          height={560}
          focusCenter={selected ? [selected.lat, selected.lng] : null}
          onSelectEvent={setSelected}
        />

        {selected && (
          <div
            style={{
              marginTop: 14,
              padding: 14,
              borderRadius: 10,
              background: '#0b1322',
              border: '1px solid #2a3f66',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <div>
              <div style={{ fontSize: 11, color: '#38bdf8', fontWeight: 700, textTransform: 'uppercase' }}>
                {selected.categoryLabel} · {selected.sourceLabel}
              </div>
              <div style={{ fontSize: 16, fontWeight: 700 }}>{selected.title}</div>
              <div style={{ fontSize: 13, color: '#9cb2d3' }}>
                {selected.subtitle} · Coordinates: {selected.lat.toFixed(3)}°, {selected.lng.toFixed(3)}°
              </div>
            </div>
            <span className={`sev-pill sev-${selected.severity}`}>{selected.severity}</span>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
