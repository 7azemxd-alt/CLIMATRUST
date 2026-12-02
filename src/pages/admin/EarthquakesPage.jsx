import React, { useEffect, useMemo, useState } from 'react';
import { Activity, RefreshCw, ExternalLink } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import GlobalHazardMap from '../../components/maps/GlobalHazardMap';
import { AdminBarChart } from '../../components/charts/AdminCharts';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import { fetchUsgsEarthquakes } from '../../services/usgsService';

export default function EarthquakesPage() {
  const [feedRange, setFeedRange] = useState('day'); // 'day' (M2.5+) | 'week' (M4.5+)
  const [minMag, setMinMag] = useState(2.5);
  const [search, setSearch] = useState('');
  const [state, setState] = useState({ isLive: false, sourceLabel: 'Loading...', events: [] });
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  const loadFeed = async (range) => {
    setLoading(true);
    const res = await fetchUsgsEarthquakes(range);
    setState(res);
    setLoading(false);
  };

  useEffect(() => {
    loadFeed(feedRange);
  }, [feedRange]);

  const filtered = useMemo(() => {
    return state.events.filter((e) => {
      if (e.magnitude < minMag) return false;
      if (search.trim() && !e.place.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [state.events, minMag, search]);

  const magDistribution = useMemo(() => {
    const buckets = { '2.5–3.9': 0, '4.0–4.9': 0, '5.0–5.9': 0, '6.0+': 0 };
    for (const e of filtered) {
      if (e.magnitude >= 6) buckets['6.0+'] += 1;
      else if (e.magnitude >= 5) buckets['5.0–5.9'] += 1;
      else if (e.magnitude >= 4) buckets['4.0–4.9'] += 1;
      else buckets['2.5–3.9'] += 1;
    }
    return Object.entries(buckets).map(([range, count]) => ({ range, count }));
  }, [filtered]);

  const maxMag = Math.max(0, ...filtered.map((e) => e.magnitude));

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Earthquake Monitoring &amp; Seismic Telemetry</h1>
          <p className="admin-page-sub">
            Live epicenter tracking, magnitude &amp; focal depth metrics, and tsunami alert indicators from USGS GeoJSON.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <DataSourceBadge isLive={state.isLive} label={state.sourceLabel} />
          <button type="button" className="a-btn a-btn--cyan" onClick={() => loadFeed(feedRange)} disabled={loading}>
            <RefreshCw size={14} className={loading ? 'spin' : ''} />
            <span>Sync USGS</span>
          </button>
        </div>
      </div>

      <section className="admin-kpi-grid">
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Seismic Events Displayed</span><Activity size={16} color="#ef4444" /></div>
          <div className="admin-kpi-val">{filtered.length}</div>
          <div className="admin-kpi-foot">{feedRange === 'day' ? 'Past 24h (M2.5+)' : 'Past 7 days (M4.5+)'}</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Peak Magnitude</span></div>
          <div className="admin-kpi-val" style={{ color: maxMag >= 5.5 ? '#f87171' : '#fbbf24' }}>M{maxMag.toFixed(1)}</div>
          <div className="admin-kpi-foot">Maximum recorded in view</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Tsunami Flags</span></div>
          <div className="admin-kpi-val">{filtered.filter((e) => e.tsunami).length}</div>
          <div className="admin-kpi-foot">Official tsunami bulletin triggers</div>
        </div>
      </section>

      <div className="admin-filter-bar">
        <button type="button" className={`a-btn ${feedRange === 'day' ? 'a-btn--cyan' : ''}`} onClick={() => setFeedRange('day')}>
          Past 24h (M2.5+)
        </button>
        <button type="button" className={`a-btn ${feedRange === 'week' ? 'a-btn--cyan' : ''}`} onClick={() => setFeedRange('week')}>
          Past 7 Days (M4.5+)
        </button>
        <select className="a-select" value={minMag} onChange={(e) => setMinMag(Number(e.target.value))}>
          <option value={2.5}>Min Magnitude: 2.5+</option>
          <option value={4.0}>Min Magnitude: 4.0+</option>
          <option value={5.0}>Min Magnitude: 5.0+</option>
          <option value={6.0}>Min Magnitude: 6.0+</option>
        </select>
        <input
          type="text"
          className="a-input"
          placeholder="Search seismic region..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="admin-grid-2">
        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">Global Epicenter Map</h2>
          </div>
          <GlobalHazardMap
            height={360}
            focusCenter={selected ? [selected.lat, selected.lng] : null}
            markers={filtered.map((e) => ({
              id: e.id,
              category: 'earthquake',
              categoryLabel: `Earthquake M${e.magnitude}`,
              title: e.place,
              subtitle: `Depth ${e.depthKm} km · ${new Date(e.time).toLocaleString()}`,
              lat: e.lat,
              lng: e.lng,
              radius: Math.max(6, Math.min(14, e.magnitude * 2)),
              severity: e.magnitude >= 5.5 ? 'critical' : e.magnitude >= 4.5 ? 'warning' : 'normal',
              sourceLabel: state.isLive ? 'USGS Live' : 'Demo',
            }))}
          />
        </div>

        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">Magnitude Distribution</h2>
          </div>
          <AdminBarChart
            data={magDistribution}
            xKey="range"
            height={360}
            bars={[{ key: 'count', name: 'Earthquake Count', color: '#ef4444' }]}
          />
        </div>
      </div>

      <div className="admin-panel" style={{ marginTop: 18 }}>
        <div className="admin-panel-head">
          <h2 className="admin-panel-title">Seismic Event Timeline</h2>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Mag</th>
                <th>Location</th>
                <th>Depth</th>
                <th>Epicenter</th>
                <th>Time (UTC)</th>
                <th>USGS</th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, 25).map((e) => (
                <tr key={e.id} onClick={() => setSelected(e)} style={{ cursor: 'pointer' }}>
                  <td>
                    <span className={`sev-pill ${e.magnitude >= 5.5 ? 'sev-critical' : e.magnitude >= 4.5 ? 'sev-warning' : 'sev-normal'}`}>
                      M{e.magnitude.toFixed(1)}
                    </span>
                  </td>
                  <td style={{ fontWeight: 600 }}>{e.place}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{e.depthKm} km</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                    {e.lat.toFixed(2)}°, {e.lng.toFixed(2)}°
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                    {new Date(e.time).toISOString().replace('T', ' ').slice(0, 16)}
                  </td>
                  <td>
                    <a href={e.url} target="_blank" rel="noreferrer" className="a-btn" style={{ padding: '4px 8px' }}>
                      <ExternalLink size={12} />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
