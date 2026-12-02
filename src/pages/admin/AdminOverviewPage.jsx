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
} from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import GlobalHazardMap from '../../components/maps/GlobalHazardMap';
import { AdminBarChart } from '../../components/charts/AdminCharts';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import {
  DEMO_FLOOD_EVENTS,
  DEMO_WILDFIRE_HOTSPOTS,
  DEMO_EXTREME_WEATHER,
  DEMO_HEATWAVES,
  DEMO_STORMS,
  DEMO_VOLCANOES,
  DATA_SOURCES_REGISTRY,
} from '../../data/hazardsData';
import { fetchUsgsEarthquakes } from '../../services/usgsService';
import { fetchNasaEonetEvents } from '../../services/eonetService';

const HAZARD_TYPES = [
  { id: 'all', label: 'All Hazards' },
  { id: 'earthquake', label: 'Earthquakes (Live)' },
  { id: 'flood', label: 'Floods' },
  { id: 'wildfire', label: 'Wildfires' },
  { id: 'storm', label: 'Storms' },
  { id: 'heatwave', label: 'Heatwaves' },
  { id: 'weather', label: 'Extreme Weather' },
  { id: 'volcano', label: 'Volcanoes' },
];

export default function AdminOverviewPage() {
  const [eqState, setEqState] = useState({ isLive: false, sourceLabel: 'Loading...', events: [] });
  const [eonetState, setEonetState] = useState({ isLive: false, sourceLabel: 'Loading...', events: [] });
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);

  const loadLiveFeeds = async () => {
    setLoading(true);
    const [eq, eonet] = await Promise.all([fetchUsgsEarthquakes('day'), fetchNasaEonetEvents(30)]);
    setEqState(eq);
    setEonetState(eonet);
    setLoading(false);
  };

  useEffect(() => {
    loadLiveFeeds();
  }, []);

  const allMarkers = useMemo(() => {
    const eqMarkers = eqState.events.slice(0, 20).map((e) => ({
      id: `eq-${e.id}`,
      category: 'earthquake',
      categoryLabel: 'Earthquake',
      title: `M${e.magnitude} — ${e.place}`,
      subtitle: `Depth: ${e.depthKm} km · ${new Date(e.time).toLocaleString()}`,
      lat: e.lat,
      lng: e.lng,
      severity: e.magnitude >= 5.5 ? 'critical' : e.magnitude >= 4.5 ? 'warning' : 'normal',
      sourceLabel: eqState.isLive ? 'USGS Live' : 'Demo Seismic',
    }));

    const floodMarkers = DEMO_FLOOD_EVENTS.map((f) => ({
      id: f.id,
      category: 'flood',
      categoryLabel: 'Flood Watch',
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
      categoryLabel: 'Wildfire Hotspot',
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
      categoryLabel: 'Storm / Cyclone',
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
      categoryLabel: 'Heatwave',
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
      title: x.title,
      subtitle: `${x.region} · Wind ${x.maxWindKmh} km/h`,
      lat: x.lat,
      lng: x.lng,
      severity: x.severity,
      sourceLabel: 'Demo Met',
    }));

    const volcMarkers = DEMO_VOLCANOES.map((v) => ({
      id: v.id,
      category: 'volcano',
      categoryLabel: 'Volcano',
      title: `${v.name} (${v.country})`,
      subtitle: `${v.alertLevel} · ${v.activitySummary}`,
      lat: v.lat,
      lng: v.lng,
      severity: v.severity,
      sourceLabel: 'Demo GVP',
    }));

    return [
      ...eqMarkers,
      ...floodMarkers,
      ...fireMarkers,
      ...stormMarkers,
      ...heatMarkers,
      ...wxMarkers,
      ...volcMarkers,
    ];
  }, [eqState]);

  const filteredMarkers = useMemo(() => {
    return allMarkers.filter((m) => {
      if (categoryFilter !== 'all' && m.category !== categoryFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          m.title.toLowerCase().includes(q) ||
          (m.subtitle || '').toLowerCase().includes(q) ||
          m.categoryLabel.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [allMarkers, categoryFilter, search]);

  const criticalCount = allMarkers.filter((m) => m.severity === 'critical').length;

  const activityChartData = [
    { domain: 'Earthquakes', active: eqState.events.length || 4, critical: eqState.events.filter((e) => e.magnitude >= 5.5).length },
    { domain: 'Floods', active: DEMO_FLOOD_EVENTS.length, critical: DEMO_FLOOD_EVENTS.filter((f) => f.severity === 'critical').length },
    { domain: 'Wildfires', active: DEMO_WILDFIRE_HOTSPOTS.length + eonetState.events.filter((e) => e.categoryId === 'wildfires').length, critical: 1 },
    { domain: 'Storms', active: DEMO_STORMS.length, critical: 1 },
    { domain: 'Heatwaves', active: DEMO_HEATWAVES.length, critical: 1 },
    { domain: 'Volcanoes', active: DEMO_VOLCANOES.length, critical: 0 },
  ];

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Global Earth Intelligence Overview</h1>
          <p className="admin-page-sub">
            Multi-hazard command dashboard combining live USGS &amp; NASA EONET feeds with labeled demonstration datasets.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <DataSourceBadge isLive={eqState.isLive} label={eqState.isLive ? 'USGS & EONET Live' : 'Offline Fallback'} />
          <button type="button" className="a-btn a-btn--cyan" onClick={loadLiveFeeds} disabled={loading}>
            <RefreshCw size={14} className={loading ? 'spin' : ''} />
            <span>Sync Live Feeds</span>
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <section className="admin-kpi-grid">
        <div className="admin-kpi-card">
          <div className="admin-kpi-top">
            <span>Active Hazard Events</span>
            <ShieldAlert size={16} color="#06b6d4" />
          </div>
          <div className="admin-kpi-val">{allMarkers.length}</div>
          <div className="admin-kpi-foot">Live seismic + multi-hazard layers</div>
        </div>

        <div className="admin-kpi-card">
          <div className="admin-kpi-top">
            <span>Critical Alerts</span>
            <AlertTriangle size={16} color="#ef4444" />
          </div>
          <div className="admin-kpi-val" style={{ color: '#f87171' }}>{criticalCount}</div>
          <div className="admin-kpi-foot">Immediate operational watch</div>
        </div>

        <div className="admin-kpi-card">
          <div className="admin-kpi-top">
            <span>High-Risk Regions</span>
            <Globe size={16} color="#f59e0b" />
          </div>
          <div className="admin-kpi-val" style={{ color: '#fbbf24' }}>9</div>
          <div className="admin-kpi-foot">North Atlantic, SE Asia, Gran Chaco</div>
        </div>

        <div className="admin-kpi-card">
          <div className="admin-kpi-top">
            <span>Monitored Countries</span>
            <Activity size={16} color="#10b981" />
          </div>
          <div className="admin-kpi-val">194</div>
          <div className="admin-kpi-foot">Global grid &amp; WMO coverage</div>
        </div>

        <div className="admin-kpi-card">
          <div className="admin-kpi-top">
            <span>Connected Data Sources</span>
            <Database size={16} color="#3b82f6" />
          </div>
          <div className="admin-kpi-val">{DATA_SOURCES_REGISTRY.length}</div>
          <div className="admin-kpi-foot">3 live open APIs · 2 proxy/demo</div>
        </div>
      </section>

      {/* Interactive Global Map + Event Details */}
      <section className="admin-panel">
        <div className="admin-panel-head">
          <h2 className="admin-panel-title">
            <Globe size={17} color="#06b6d4" />
            <span>Global Multi-Hazard Intelligence Map</span>
          </h2>
          <Link to="/admin/map" className="a-btn">
            <span>Expand Full Map</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="admin-filter-bar">
          <div style={{ position: 'relative', flex: '1 1 220px', maxWidth: 320 }}>
            <Search size={14} style={{ position: 'absolute', left: 10, top: 10, color: '#64748b' }} />
            <input
              type="text"
              className="a-input"
              style={{ width: '100%', paddingLeft: 32 }}
              placeholder="Search event, country, hazard..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {HAZARD_TYPES.map((ht) => (
            <button
              key={ht.id}
              type="button"
              onClick={() => setCategoryFilter(ht.id)}
              className={`a-btn ${categoryFilter === ht.id ? 'a-btn--cyan' : ''}`}
            >
              {ht.label}
            </button>
          ))}
        </div>

        <div className="admin-grid-2" style={{ marginBottom: 0 }}>
          <GlobalHazardMap
            markers={filteredMarkers}
            tracks={DEMO_STORMS.map((s) => ({ id: s.id, positions: s.track, color: '#06b6d4' }))}
            height={440}
            focusCenter={selectedEvent ? [selectedEvent.lat, selectedEvent.lng] : null}
            onSelectEvent={setSelectedEvent}
          />

          <div
            style={{
              background: '#0b1322',
              border: '1px solid #1e2d4a',
              borderRadius: 12,
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              maxHeight: 440,
              overflowY: 'auto',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: 14 }}>Latest Observations ({filteredMarkers.length})</strong>
              {selectedEvent && (
                <button type="button" className="a-btn" style={{ padding: '4px 8px', fontSize: 11 }} onClick={() => setSelectedEvent(null)}>
                  Clear Selection
                </button>
              )}
            </div>

            {selectedEvent && (
              <div style={{ padding: 12, borderRadius: 10, background: 'rgba(6, 182, 212, 0.12)', border: '1px solid rgba(6, 182, 212, 0.4)' }}>
                <div style={{ fontSize: 11, color: '#67e8f9', fontWeight: 700, textTransform: 'uppercase' }}>
                  Selected · {selectedEvent.categoryLabel}
                </div>
                <div style={{ fontWeight: 700, fontSize: 14, margin: '4px 0' }}>{selectedEvent.title}</div>
                <div style={{ fontSize: 12.5, color: '#cbd5e1' }}>{selectedEvent.subtitle}</div>
              </div>
            )}

            {filteredMarkers.slice(0, 12).map((ev) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => setSelectedEvent(ev)}
                style={{
                  textAlign: 'left',
                  padding: '10px 12px',
                  borderRadius: 9,
                  background: selectedEvent?.id === ev.id ? '#16233d' : '#101a2e',
                  border: '1px solid #1e2d4a',
                  color: '#e2e8f0',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
                  <span style={{ fontSize: 11, color: '#38bdf8', fontWeight: 600 }}>{ev.categoryLabel}</span>
                  <span className={`sev-pill sev-${ev.severity}`}>{ev.severity}</span>
                </div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{ev.title}</div>
                <div style={{ fontSize: 11.5, color: '#8aa0c2', marginTop: 2 }}>{ev.subtitle}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Analytics & Live EONET Feed */}
      <section className="admin-grid-equal">
        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">Global Hazard Activity by Domain</h2>
            <DataSourceBadge isLive={eqState.isLive} label="Mixed Live + Demo" />
          </div>
          <AdminBarChart
            data={activityChartData}
            xKey="domain"
            bars={[
              { key: 'active', name: 'Active Events', color: '#06b6d4' },
              { key: 'critical', name: 'Critical Severity', color: '#ef4444' },
            ]}
          />
        </div>

        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">NASA EONET Open Natural Events</h2>
            <DataSourceBadge isLive={eonetState.isLive} label={eonetState.sourceLabel} />
          </div>
          <div className="admin-table-wrap" style={{ maxHeight: 240, overflowY: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Event</th>
                  <th>Category</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {eonetState.events.slice(0, 8).map((ev) => (
                  <tr key={ev.id}>
                    <td style={{ fontWeight: 600 }}>{ev.title}</td>
                    <td>
                      <span className="sev-pill sev-info">{ev.category}</span>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                      {new Date(ev.date).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </AdminLayout>
  );
}
