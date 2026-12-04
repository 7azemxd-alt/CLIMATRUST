import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldAlert,
  AlertTriangle,
  Globe,
  Database,
  Activity,
  Search,
  RefreshCw,
  ArrowUpRight,
  MapPin,
} from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import GlobalHazardMap from '../../components/maps/GlobalHazardMap';
import HazardExplorer from '../../components/common/HazardExplorer';
import { AdminBarChart } from '../../components/charts/AdminCharts';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import {
  DEMO_FLOOD_EVENTS,
  DEMO_WILDFIRE_HOTSPOTS,
  DEMO_EXTREME_WEATHER,
  DEMO_HEATWAVES,
  DEMO_STORMS,
  DATA_SOURCES_REGISTRY,
} from '../../data/hazardsData';
import { ARAB_COUNTRIES, findArabCountryByName } from '../../data/arabCountries';
import { fetchUsgsEarthquakes } from '../../services/usgsService';
import { fetchNasaEonetEvents } from '../../services/eonetService';

const HAZARD_TYPES = [
  { id: 'all', label: 'All 6 Hazards', explorerId: 'floods' },
  { id: 'flood', label: 'Floods', explorerId: 'floods' },
  { id: 'wildfire', label: 'Wildfires', explorerId: 'wildfires' },
  { id: 'earthquake', label: 'Earthquakes', explorerId: 'earthquakes' },
  { id: 'weather', label: 'Extreme Weather', explorerId: 'extreme-weather' },
  { id: 'heatwave', label: 'Heatwaves', explorerId: 'heatwaves' },
  { id: 'storm', label: 'Storms', explorerId: 'storms' },
];

export default function AdminOverviewPage() {
  const [eqState, setEqState] = useState({ isLive: false, sourceLabel: 'Loading...', events: [] });
  const [eonetState, setEonetState] = useState({ isLive: false, sourceLabel: 'Loading...', events: [] });
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [explorerHazardId, setExplorerHazardId] = useState('floods');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [search, setSearch] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);

  const loadLiveFeeds = async () => {
    setLoading(true);
    const [eq, eonet] = await Promise.all([fetchUsgsEarthquakes('week'), fetchNasaEonetEvents(60)]);
    setEqState(eq);
    setEonetState(eonet);
    setLoading(false);
  };

  useEffect(() => {
    loadLiveFeeds();
  }, []);

  const allMarkers = useMemo(() => {
    const eqMarkers = eqState.events.map((e) => ({
      id: `eq-${e.id}`,
      category: 'earthquake',
      categoryLabel: 'Earthquake',
      country: e.country,
      title: `M${e.magnitude} — ${e.place}`,
      subtitle: `Depth: ${e.depthKm} km · ${new Date(e.time).toLocaleString()}`,
      lat: e.lat,
      lng: e.lng,
      severity: e.magnitude >= 5.5 ? 'critical' : e.magnitude >= 4.5 ? 'warning' : 'normal',
      sourceLabel: eqState.isLive ? 'USGS Live (Arab Region)' : 'Demo Seismic',
    }));

    const floodMarkers = DEMO_FLOOD_EVENTS.map((f) => ({
      id: f.id,
      category: 'flood',
      categoryLabel: 'Floods',
      country: f.country,
      title: f.name,
      subtitle: `${f.country} · ${f.rainfall24hMm}mm/24h · Extent ${f.extentKm2} km²`,
      lat: f.lat,
      lng: f.lng,
      severity: f.severity,
      sourceLabel: 'Demo Hydro',
    }));

    const fireMarkers = DEMO_WILDFIRE_HOTSPOTS.map((w) => ({
      id: w.id,
      category: 'wildfire',
      categoryLabel: 'Wildfires',
      country: w.country,
      title: w.name,
      subtitle: `${w.country} · FRP ${w.frpMw} MW`,
      lat: w.lat,
      lng: w.lng,
      severity: w.severity,
      sourceLabel: 'Demo VIIRS',
    }));

    const stormMarkers = DEMO_STORMS.map((s) => ({
      id: s.id,
      category: 'storm',
      categoryLabel: 'Storms',
      country: s.country,
      title: s.name,
      subtitle: `${s.basin} · ${s.windKmh} km/h · ${s.pressureHpa} hPa`,
      lat: s.lat,
      lng: s.lng,
      severity: s.severity,
      sourceLabel: 'Demo Storm',
    }));

    const heatMarkers = DEMO_HEATWAVES.map((h) => ({
      id: h.id,
      category: 'heatwave',
      categoryLabel: 'Heatwaves',
      country: h.country,
      title: h.region,
      subtitle: `Peak ${h.peakTempC}°C (${h.baselineAnomalyC}) · ${h.durationDays} days`,
      lat: h.lat,
      lng: h.lng,
      severity: h.severity,
      sourceLabel: 'Demo Thermal',
    }));

    const wxMarkers = DEMO_EXTREME_WEATHER.map((x) => ({
      id: x.id,
      category: 'weather',
      categoryLabel: 'Extreme Weather',
      country: x.country,
      title: x.title,
      subtitle: `${x.region} · Wind ${x.maxWindKmh} km/h`,
      lat: x.lat,
      lng: x.lng,
      severity: x.severity,
      sourceLabel: 'Demo Met',
    }));

    return [
      ...floodMarkers,
      ...fireMarkers,
      ...eqMarkers,
      ...wxMarkers,
      ...heatMarkers,
      ...stormMarkers,
    ];
  }, [eqState]);

  const filteredMarkers = useMemo(() => {
    return allMarkers.filter((m) => {
      if (categoryFilter !== 'all' && m.category !== categoryFilter) return false;
      if (selectedCountry && (m.country || '').toLowerCase() !== selectedCountry.toLowerCase()) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          m.title.toLowerCase().includes(q) ||
          (m.subtitle || '').toLowerCase().includes(q) ||
          (m.country || '').toLowerCase().includes(q) ||
          m.categoryLabel.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [allMarkers, categoryFilter, selectedCountry, search]);

  const criticalCount = filteredMarkers.filter((m) => m.severity === 'critical').length;
  const activeCountryMeta = selectedCountry ? findArabCountryByName(selectedCountry) : null;

  const activityChartData = [
    { domain: 'Floods', active: DEMO_FLOOD_EVENTS.length, critical: DEMO_FLOOD_EVENTS.filter((f) => f.severity === 'critical').length },
    { domain: 'Wildfires', active: DEMO_WILDFIRE_HOTSPOTS.length, critical: 1 },
    { domain: 'Earthquakes', active: eqState.events.length, critical: eqState.events.filter((e) => e.magnitude >= 5.5).length },
    { domain: 'Extreme Wx', active: DEMO_EXTREME_WEATHER.length, critical: 1 },
    { domain: 'Heatwaves', active: DEMO_HEATWAVES.length, critical: 1 },
    { domain: 'Storms', active: DEMO_STORMS.length, critical: 1 },
  ];

  const handleExplorerSelect = (hazardObj) => {
    setExplorerHazardId(hazardObj.id);
    setCategoryFilter(hazardObj.key);
  };

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Arab World Earth Intelligence Overview</h1>
          <p className="admin-page-sub">
            Regional multi-hazard command center covering the 22 Arab League countries across 6 active hazard categories.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <DataSourceBadge isLive={eqState.isLive} label={eqState.isLive ? 'USGS & EONET Live (Arab Region)' : 'Offline Sample Mode'} />
          <button type="button" className="a-btn a-btn--cyan" onClick={loadLiveFeeds} disabled={loading}>
            <RefreshCw size={14} className={loading ? 'spin' : ''} />
            <span>Sync Regional Feeds</span>
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <section className="admin-kpi-grid">
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Arab League Scope</span><Globe size={16} color="var(--ct-accent)" /></div>
          <div className="admin-kpi-val">22</div>
          <div className="admin-kpi-foot">Member countries monitored</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Filtered Hazard Events</span><ShieldAlert size={16} color="var(--ct-accent-support)" /></div>
          <div className="admin-kpi-val">{filteredMarkers.length}</div>
          <div className="admin-kpi-foot">{selectedCountry || 'Across Arab region'}</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Critical Alerts</span><AlertTriangle size={16} color="#dc2626" /></div>
          <div className="admin-kpi-val" style={{ color: '#dc2626' }}>{criticalCount}</div>
          <div className="admin-kpi-foot">High-priority regional watch</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Active Hazard Domains</span><Activity size={16} color="#E5A63B" /></div>
          <div className="admin-kpi-val">6</div>
          <div className="admin-kpi-foot">Floods, Fires, Quakes, Wx, Heat, Storms</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Connected Data Sources</span><Database size={16} color="var(--ct-accent)" /></div>
          <div className="admin-kpi-val">{DATA_SOURCES_REGISTRY.length}</div>
          <div className="admin-kpi-foot">Live open APIs + Natural Earth geo</div>
        </div>
      </section>

      {/* Dynamic 6-Hazard Crossfade Explorer */}
      <div style={{ marginBottom: 20 }}>
        <HazardExplorer
          activeHazardId={explorerHazardId}
          onSelectHazard={handleExplorerSelect}
          showAdminLinks
          hazardCounts={{
            flood: DEMO_FLOOD_EVENTS.length,
            wildfire: DEMO_WILDFIRE_HOTSPOTS.length,
            earthquake: eqState.events.length,
            weather: DEMO_EXTREME_WEATHER.length,
            heatwave: DEMO_HEATWAVES.length,
            storm: DEMO_STORMS.length,
          }}
        />
      </div>

      {/* Interactive Arab World Map + Country & Event Inspector */}
      <section className="admin-panel">
        <div className="admin-panel-head">
          <h2 className="admin-panel-title">
            <Globe size={17} color="var(--ct-accent)" />
            <span>Arab World Multi-Hazard Map (Click Any Country Boundary)</span>
          </h2>
          <Link to="/admin/map" className="a-btn">
            <span>Expand Regional Map</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="admin-filter-bar">
          <div style={{ position: 'relative', flex: '1 1 200px', maxWidth: 280 }}>
            <Search size={14} style={{ position: 'absolute', left: 10, top: 10, color: 'var(--ct-text-muted)' }} />
            <input
              type="text"
              className="a-input"
              style={{ width: '100%', paddingLeft: 32 }}
              placeholder="Search Arab country or hazard..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="a-select"
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            aria-label="Filter by Arab League country"
          >
            <option value="">All 22 Arab Countries</option>
            {ARAB_COUNTRIES.map((c) => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>

          {HAZARD_TYPES.map((ht) => (
            <button
              key={ht.id}
              type="button"
              onClick={() => {
                setCategoryFilter(ht.id);
                setExplorerHazardId(ht.explorerId);
              }}
              className={`a-btn ${categoryFilter === ht.id ? 'a-btn--cyan' : ''}`}
            >
              {ht.label}
            </button>
          ))}
        </div>

        <div className="admin-grid-2" style={{ marginBottom: 0 }}>
          <GlobalHazardMap
            markers={filteredMarkers}
            tracks={
              categoryFilter === 'all' || categoryFilter === 'storm'
                ? DEMO_STORMS.map((s) => ({ id: s.id, positions: s.track, color: '#168C91' }))
                : []
            }
            height={440}
            selectedCountry={selectedCountry}
            onSelectCountry={setSelectedCountry}
            focusCenter={selectedEvent ? [selectedEvent.lat, selectedEvent.lng] : null}
            onSelectEvent={setSelectedEvent}
          />

          <div
            style={{
              background: 'var(--ct-bg-elevated)',
              border: '1px solid var(--ct-border)',
              borderRadius: 12,
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              maxHeight: 440,
              overflowY: 'auto',
            }}
          >
            {activeCountryMeta && (
              <div style={{ padding: 12, borderRadius: 10, background: 'var(--ct-surface-soft)', border: '1px solid var(--ct-accent)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--ct-accent)' }}>
                    <MapPin size={12} style={{ verticalAlign: 'middle' }} /> {activeCountryMeta.subRegion}
                  </span>
                  <button type="button" className="a-btn" style={{ padding: '2px 7px', fontSize: 11 }} onClick={() => setSelectedCountry('')}>
                    Reset
                  </button>
                </div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>{activeCountryMeta.name} ({activeCountryMeta.capital})</div>
                <div style={{ fontSize: 12.5, color: 'var(--ct-text-secondary)', marginTop: 4 }}>{activeCountryMeta.climateProfile}</div>
                <div style={{ fontSize: 11.5, marginTop: 6, color: 'var(--ct-text-muted)' }}>
                  Primary Hazards: {activeCountryMeta.primaryHazards.join(' · ')}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: 14 }}>Regional Observations ({filteredMarkers.length})</strong>
              {selectedEvent && (
                <button type="button" className="a-btn" style={{ padding: '4px 8px', fontSize: 11 }} onClick={() => setSelectedEvent(null)}>
                  Clear
                </button>
              )}
            </div>

            {filteredMarkers.length === 0 ? (
              <div style={{ padding: 18, textAlign: 'center', fontSize: 13, color: 'var(--ct-text-muted)' }}>
                No active events recorded for this specific country/category filter right now.
              </div>
            ) : (
              filteredMarkers.slice(0, 14).map((ev) => (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => setSelectedEvent(ev)}
                  style={{
                    textAlign: 'left',
                    padding: '10px 12px',
                    borderRadius: 9,
                    background: selectedEvent?.id === ev.id ? 'var(--ct-surface-soft)' : 'var(--ct-surface)',
                    border: '1px solid var(--ct-border)',
                    color: 'var(--ct-text)',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
                    <span style={{ fontSize: 11, color: 'var(--ct-accent)', fontWeight: 700 }}>
                      {ev.categoryLabel} {ev.country ? `· ${ev.country}` : ''}
                    </span>
                    <span className={`sev-pill sev-${ev.severity}`}>{ev.severity}</span>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{ev.title}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--ct-text-muted)', marginTop: 2 }}>{ev.subtitle}</div>
                </button>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Bottom Analytics & Regional EONET Feed */}
      <section className="admin-grid-equal">
        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">Arab Region Hazard Activity (6 Domains)</h2>
            <DataSourceBadge isLive={eqState.isLive} label="Live USGS + Regional Demo" />
          </div>
          <AdminBarChart
            data={activityChartData}
            xKey="domain"
            bars={[
              { key: 'active', name: 'Active Events', color: '#43A66C' },
              { key: 'critical', name: 'Critical Severity', color: '#dc2626' },
            ]}
          />
        </div>

        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">NASA EONET Open Events (Arab Region Filtered)</h2>
            <DataSourceBadge isLive={eonetState.isLive} label={eonetState.sourceLabel} />
          </div>
          {eonetState.events.length === 0 ? (
            <div style={{ padding: 28, textAlign: 'center', fontSize: 13.5, color: 'var(--ct-text-muted)' }}>
              No open NASA EONET natural event polygons currently intersect the 22 Arab League countries.
            </div>
          ) : (
            <div className="admin-table-wrap" style={{ maxHeight: 240, overflowY: 'auto' }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Event</th>
                    <th>Country</th>
                    <th>Category</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {eonetState.events.slice(0, 8).map((ev) => (
                    <tr key={ev.id}>
                      <td style={{ fontWeight: 600 }}>{ev.title}</td>
                      <td>{ev.country}</td>
                      <td><span className="sev-pill sev-info">{ev.category}</span></td>
                      <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                        {new Date(ev.date).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </AdminLayout>
  );
}
