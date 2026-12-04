import React, { useEffect, useMemo, useState } from 'react';
import { MapPin, ShieldCheck, Globe2, Search, Layers } from 'lucide-react';
import VisitorLayout from '../../layouts/VisitorLayout';
import GlobalHazardMap from '../../components/maps/GlobalHazardMap';
import HazardExplorer from '../../components/common/HazardExplorer';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import { ARAB_COUNTRIES, findArabCountryByName } from '../../data/arabCountries';
import {
  DEMO_FLOOD_EVENTS,
  DEMO_WILDFIRE_HOTSPOTS,
  DEMO_EXTREME_WEATHER,
  DEMO_HEATWAVES,
  DEMO_STORMS,
} from '../../data/hazardsData';
import { fetchUsgsEarthquakes } from '../../services/usgsService';

export function PublicLiveMapPage() {
  const [eqState, setEqState] = useState({ isLive: false, events: [] });
  const [selectedHazard, setSelectedHazard] = useState('all');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    fetchUsgsEarthquakes('week').then(setEqState);
  }, []);

  const markers = useMemo(() => {
    const raw = [
      ...DEMO_FLOOD_EVENTS.map((f) => ({ id: f.id, category: 'flood', categoryLabel: 'Floods', country: f.country, title: f.name, subtitle: `${f.rainfall24hMm}mm/24h`, lat: f.lat, lng: f.lng, severity: f.severity, sourceLabel: 'Demo Hydro' })),
      ...DEMO_WILDFIRE_HOTSPOTS.map((w) => ({ id: w.id, category: 'wildfire', categoryLabel: 'Wildfires', country: w.country, title: w.name, subtitle: `FRP ${w.frpMw} MW`, lat: w.lat, lng: w.lng, severity: w.severity, sourceLabel: 'Demo VIIRS' })),
      ...eqState.events.map((e) => ({ id: `eq-${e.id}`, category: 'earthquake', categoryLabel: 'Earthquakes', country: e.country, title: `M${e.magnitude} — ${e.place}`, subtitle: `Depth ${e.depthKm} km`, lat: e.lat, lng: e.lng, severity: e.magnitude >= 5.5 ? 'critical' : 'warning', sourceLabel: eqState.isLive ? 'USGS Live' : 'Demo Seismic' })),
      ...DEMO_EXTREME_WEATHER.map((x) => ({ id: x.id, category: 'weather', categoryLabel: 'Extreme Weather', country: x.country, title: x.title, subtitle: `${x.region} · ${x.maxWindKmh} km/h`, lat: x.lat, lng: x.lng, severity: x.severity, sourceLabel: 'Demo Met' })),
      ...DEMO_HEATWAVES.map((h) => ({ id: h.id, category: 'heatwave', categoryLabel: 'Heatwaves', country: h.country, title: h.region, subtitle: `Peak ${h.peakTempC}°C`, lat: h.lat, lng: h.lng, severity: h.severity, sourceLabel: 'Demo Thermal' })),
      ...DEMO_STORMS.map((s) => ({ id: s.id, category: 'storm', categoryLabel: 'Storms', country: s.country, title: s.name, subtitle: `${s.windKmh} km/h`, lat: s.lat, lng: s.lng, severity: s.severity, sourceLabel: 'Demo Storm' })),
    ];

    return raw.filter((m) => {
      if (selectedHazard !== 'all' && m.category !== selectedHazard) return false;
      if (selectedCountry && (m.country || '').toLowerCase() !== selectedCountry.toLowerCase()) return false;
      return true;
    });
  }, [eqState, selectedHazard, selectedCountry]);

  const countryInfo = selectedCountry ? findArabCountryByName(selectedCountry) : null;

  return (
    <VisitorLayout>
      <div className="v-welcome-bar">
        <div>
          <h1 className="v-welcome-title">Arab Region Live Hazard Map</h1>
          <div className="v-welcome-meta">
            <span>22 Arab League Member States · Click any country boundary to inspect alerts</span>
            <DataSourceBadge isLive={eqState.isLive} label={eqState.isLive ? 'USGS Regional Live + Demo' : 'Demo Sample'} />
          </div>
        </div>
      </div>

      <div className="v-card" style={{ marginBottom: 20 }}>
        <div className="admin-filter-bar">
          <select className="a-select" value={selectedCountry} onChange={(e) => setSelectedCountry(e.target.value)}>
            <option value="">All 22 Arab Countries</option>
            {ARAB_COUNTRIES.map((c) => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>

          {[
            { id: 'all', label: 'All Hazards' },
            { id: 'flood', label: 'Floods' },
            { id: 'wildfire', label: 'Wildfires' },
            { id: 'earthquake', label: 'Earthquakes' },
            { id: 'weather', label: 'Extreme Weather' },
            { id: 'heatwave', label: 'Heatwaves' },
            { id: 'storm', label: 'Storms' },
          ].map((h) => (
            <button
              key={h.id}
              type="button"
              onClick={() => setSelectedHazard(h.id)}
              className={`v-btn ${selectedHazard === h.id ? 'v-btn--primary' : ''}`}
              style={{ padding: '7px 12px', fontSize: 12.5 }}
            >
              {h.label}
            </button>
          ))}
        </div>

        <GlobalHazardMap
          markers={markers}
          tracks={selectedHazard === 'all' || selectedHazard === 'storm' ? DEMO_STORMS.map((s) => ({ id: s.id, positions: s.track, color: '#168C91' })) : []}
          height={480}
          selectedCountry={selectedCountry}
          onSelectCountry={setSelectedCountry}
          onSelectEvent={setSelectedEvent}
        />

        {countryInfo && (
          <div style={{ marginTop: 14, padding: 14, borderRadius: 12, background: 'var(--ct-surface-soft)', border: '1px solid var(--ct-border)' }}>
            <strong>{countryInfo.name} ({countryInfo.capital})</strong> · {countryInfo.subRegion}
            <p style={{ margin: '6px 0 4px', fontSize: 13.5 }}>{countryInfo.climateProfile}</p>
            <div style={{ fontSize: 12.5, color: 'var(--ct-text-muted)' }}>
              Primary Hazards: {countryInfo.primaryHazards.join(' · ')} · Regional Status: <strong>{countryInfo.recentAlertLevel}</strong>
            </div>
          </div>
        )}

        {selectedEvent && (
          <div style={{ marginTop: 12, padding: 12, borderRadius: 10, background: 'var(--ct-bg-elevated)', border: '1px solid var(--ct-border)' }}>
            <strong>{selectedEvent.categoryLabel}:</strong> {selectedEvent.title} ({selectedEvent.country}) — {selectedEvent.subtitle}
          </div>
        )}
      </div>
    </VisitorLayout>
  );
}

export function PublicHazardsPage() {
  const [activeHazardId, setActiveHazardId] = useState('floods');

  return (
    <VisitorLayout>
      <div className="v-welcome-bar">
        <div>
          <h1 className="v-welcome-title">Regional Hazard Explorer</h1>
          <div className="v-welcome-meta">
            <span>Select any of the 6 primary hazard categories monitored across the Arab League</span>
          </div>
        </div>
      </div>

      <HazardExplorer
        activeHazardId={activeHazardId}
        onSelectHazard={(h) => setActiveHazardId(h.id)}
        hazardCounts={{
          flood: DEMO_FLOOD_EVENTS.length,
          wildfire: DEMO_WILDFIRE_HOTSPOTS.length,
          earthquake: 'USGS Regional',
          weather: DEMO_EXTREME_WEATHER.length,
          heatwave: DEMO_HEATWAVES.length,
          storm: DEMO_STORMS.length,
        }}
      />
    </VisitorLayout>
  );
}

export function PublicRegionalInsightsPage() {
  const [query, setQuery] = useState('');
  const filteredCountries = ARAB_COUNTRIES.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.subRegion.toLowerCase().includes(query.toLowerCase()) ||
      c.primaryHazards.some((h) => h.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <VisitorLayout>
      <div className="v-welcome-bar">
        <div>
          <h1 className="v-welcome-title">Arab World Regional Insights (22 Countries)</h1>
          <div className="v-welcome-meta">
            <span>Environmental hazard profiles from Morocco &amp; Mauritania to Oman &amp; Qatar</span>
          </div>
        </div>
        <div style={{ position: 'relative', minWidth: 260 }}>
          <Search size={15} style={{ position: 'absolute', left: 11, top: 11, color: 'var(--ct-text-muted)' }} />
          <input
            type="text"
            className="ct-input"
            style={{ width: '100%', paddingLeft: 34 }}
            placeholder="Filter country or hazard..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
        {filteredCountries.map((c) => (
          <div key={c.id} className="v-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ct-accent)', textTransform: 'uppercase' }}>
                <MapPin size={12} style={{ verticalAlign: 'middle' }} /> {c.subRegion}
              </span>
              <span className={`sev-pill ${c.recentAlertLevel === 'Critical' ? 'sev-critical' : c.recentAlertLevel === 'Warning' ? 'sev-warning' : 'sev-normal'}`}>
                {c.recentAlertLevel}
              </span>
            </div>
            <h3 style={{ margin: 0, fontSize: 18 }}>{c.name} <span style={{ fontWeight: 400, fontSize: 13.5, color: 'var(--ct-text-muted)' }}>({c.capital})</span></h3>
            <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ct-text-secondary)', lineHeight: 1.5 }}>{c.climateProfile}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
              {c.primaryHazards.map((h) => (
                <span key={h} className="sev-pill sev-info">{h}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </VisitorLayout>
  );
}

export function AboutClimatrustPage() {
  return (
    <VisitorLayout>
      <div className="v-card" style={{ maxWidth: 920, margin: '0 auto', padding: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--ct-accent)', fontWeight: 700, fontSize: 12.5, textTransform: 'uppercase', marginBottom: 10 }}>
          <Globe2 size={16} />
          <span>About CLIMATRUST</span>
        </div>
        <h1 className="v-welcome-title">Understanding Our Environment. Protecting Our Region.</h1>
        <p style={{ fontSize: 15.5, lineHeight: 1.7, color: 'var(--ct-text-secondary)' }}>
          CLIMATRUST is an AI-powered Earth Intelligence and Multi-Hazard Early Warning platform dedicated exclusively
          to the 22 member states of the Arab League—from Morocco and Mauritania in the west to Oman, Qatar, and Comoros
          in the east and south.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 14, marginTop: 22 }}>
          <div className="v-cond-card">
            <div className="v-cond-head"><span>22 Arab Countries</span><Globe2 size={18} color="var(--ct-accent)" /></div>
            <div className="v-cond-desc">Interactive Natural Earth country boundaries, regional weather, and localized public alerts.</div>
          </div>
          <div className="v-cond-card">
            <div className="v-cond-head"><span>6 Active Hazard Domains</span><Layers size={18} color="var(--ct-accent)" /></div>
            <div className="v-cond-desc">Floods, Wildfires, Earthquakes, Extreme Weather, Heatwaves, and Storms.</div>
          </div>
          <div className="v-cond-card">
            <div className="v-cond-head"><span>Scientific Integrity</span><ShieldCheck size={18} color="var(--ct-accent)" /></div>
            <div className="v-cond-desc">Clear separation between live observations (Open-Meteo, USGS, NASA EONET), historical data, and AI demonstration outputs.</div>
          </div>
        </div>
      </div>
    </VisitorLayout>
  );
}
