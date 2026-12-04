import React, { useEffect, useMemo, useState } from 'react';
import { Search, Layers, MapPin } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import GlobalHazardMap from '../../components/maps/GlobalHazardMap';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import {
  DEMO_FLOOD_EVENTS,
  DEMO_WILDFIRE_HOTSPOTS,
  DEMO_EXTREME_WEATHER,
  DEMO_HEATWAVES,
  DEMO_STORMS,
} from '../../data/hazardsData';
import { ARAB_COUNTRIES, findArabCountryByName } from '../../data/arabCountries';
import { fetchUsgsEarthquakes } from '../../services/usgsService';

export default function GlobalMapPage() {
  const [eqState, setEqState] = useState({ isLive: false, events: [] });
  const [enabledLayers, setEnabledLayers] = useState({
    flood: true,
    wildfire: true,
    earthquake: true,
    weather: true,
    heatwave: true,
    storm: true,
  });
  const [selectedCountry, setSelectedCountry] = useState('');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetchUsgsEarthquakes('week').then(setEqState);
  }, []);

  const toggleLayer = (key) => {
    setEnabledLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const markers = useMemo(() => {
    const raw = [
      ...eqState.events.map((e) => ({
        id: `eq-${e.id}`,
        category: 'earthquake',
        categoryLabel: 'Earthquakes',
        country: e.country,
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
        categoryLabel: 'Floods',
        country: f.country,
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
        categoryLabel: 'Wildfires',
        country: w.country,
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
        categoryLabel: 'Storms',
        country: s.country,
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
        categoryLabel: 'Heatwaves',
        country: h.country,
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
        country: x.country,
        title: x.title,
        subtitle: x.region,
        lat: x.lat,
        lng: x.lng,
        severity: x.severity,
        sourceLabel: 'Demo',
      })),
    ];

    return raw.filter((m) => {
      if (!enabledLayers[m.category]) return false;
      if (selectedCountry && (m.country || '').toLowerCase() !== selectedCountry.toLowerCase()) return false;
      if (severityFilter !== 'all' && m.severity !== severityFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          m.title.toLowerCase().includes(q) ||
          (m.subtitle || '').toLowerCase().includes(q) ||
          (m.country || '').toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [eqState, enabledLayers, selectedCountry, severityFilter, search]);

  const countryMeta = selectedCountry ? findArabCountryByName(selectedCountry) : null;

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Arab Region Live Intelligence Map</h1>
          <p className="admin-page-sub">
            Interactive Natural Earth boundaries for all 22 Arab League countries with 6 hazard layers, country selection, and satellite imagery.
          </p>
        </div>
        <DataSourceBadge isLive={eqState.isLive} label={eqState.isLive ? 'USGS Arab Region Live' : 'Demo Layer Mode'} />
      </div>

      <div className="admin-panel">
        <div className="admin-filter-bar">
          <div style={{ position: 'relative', flex: '1 1 200px', maxWidth: 260 }}>
            <Search size={14} style={{ position: 'absolute', left: 10, top: 10, color: 'var(--ct-text-muted)' }} />
            <input
              type="text"
              className="a-input"
              style={{ width: '100%', paddingLeft: 32 }}
              placeholder="Filter markers by region..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select className="a-select" value={selectedCountry} onChange={(e) => setSelectedCountry(e.target.value)}>
            <option value="">All 22 Arab Countries</option>
            {ARAB_COUNTRIES.map((c) => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>

          <select className="a-select" value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value)}>
            <option value="all">All Severities</option>
            <option value="critical">Critical Only</option>
            <option value="warning">Warning Only</option>
            <option value="normal">Normal / Advisory</option>
          </select>

          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--ct-text-muted)' }}>
            <Layers size={14} /> Hazards:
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
          tracks={enabledLayers.storm ? DEMO_STORMS.map((s) => ({ id: s.id, positions: s.track, color: '#168C91' })) : []}
          height={540}
          selectedCountry={selectedCountry}
          onSelectCountry={setSelectedCountry}
          focusCenter={selected ? [selected.lat, selected.lng] : null}
          onSelectEvent={setSelected}
        />

        {countryMeta && (
          <div style={{ marginTop: 14, padding: 14, borderRadius: 10, background: 'var(--ct-surface-soft)', border: '1px solid var(--ct-accent)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ct-accent)', textTransform: 'uppercase' }}>
                <MapPin size={12} style={{ verticalAlign: 'middle' }} /> {countryMeta.subRegion} · Capital: {countryMeta.capital}
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, margin: '3px 0' }}>{countryMeta.name}</div>
              <div style={{ fontSize: 13, color: 'var(--ct-text-secondary)' }}>{countryMeta.climateProfile}</div>
            </div>
            <button type="button" className="a-btn" onClick={() => setSelectedCountry('')}>Clear Country Filter</button>
          </div>
        )}

        {selected && (
          <div
            style={{
              marginTop: 12,
              padding: 14,
              borderRadius: 10,
              background: 'var(--ct-bg-elevated)',
              border: '1px solid var(--ct-border)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <div>
              <div style={{ fontSize: 11, color: 'var(--ct-accent)', fontWeight: 700, textTransform: 'uppercase' }}>
                {selected.categoryLabel} · {selected.country} · {selected.sourceLabel}
              </div>
              <div style={{ fontSize: 16, fontWeight: 700 }}>{selected.title}</div>
              <div style={{ fontSize: 13, color: 'var(--ct-text-muted)' }}>
                {selected.subtitle}
              </div>
            </div>
            <span className={`sev-pill sev-${selected.severity}`}>{selected.severity}</span>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
