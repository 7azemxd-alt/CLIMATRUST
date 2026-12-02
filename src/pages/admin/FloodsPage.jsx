import React, { useMemo, useState } from 'react';
import { Waves } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import GlobalHazardMap from '../../components/maps/GlobalHazardMap';
import { AdminBarChart } from '../../components/charts/AdminCharts';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import { DEMO_FLOOD_EVENTS, FLOOD_HISTORICAL_SERIES } from '../../data/hazardsData';

export default function FloodsPage() {
  const [severityFilter, setSeverityFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    return DEMO_FLOOD_EVENTS.filter((f) => {
      if (severityFilter !== 'all' && f.severity !== severityFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return f.name.toLowerCase().includes(q) || f.country.toLowerCase().includes(q);
      }
      return true;
    });
  }, [severityFilter, search]);

  const totalExtent = filtered.reduce((sum, f) => sum + f.extentKm2, 0);
  const maxRainfall = Math.max(0, ...filtered.map((f) => f.rainfall24hMm));

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Flood Monitoring &amp; Basin Hydrology</h1>
          <p className="admin-page-sub">
            River gauge levels, 24-hour catchment rainfall, flood extent, and 6-month historical flood activity.
          </p>
        </div>
        <DataSourceBadge isLive={false} label="Demonstration Hydrological Dataset" />
      </div>

      <section className="admin-kpi-grid">
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Active Flood Zones</span><Waves size={16} color="#38bdf8" /></div>
          <div className="admin-kpi-val">{filtered.length}</div>
          <div className="admin-kpi-foot">Monitored river basins</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Estimated Flood Extent</span></div>
          <div className="admin-kpi-val">{totalExtent} km²</div>
          <div className="admin-kpi-foot">Satellite water mask (demo)</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Peak 24h Rainfall</span></div>
          <div className="admin-kpi-val" style={{ color: '#fbbf24' }}>{maxRainfall} mm</div>
          <div className="admin-kpi-foot">Upper catchment max</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Gauges Above Danger</span></div>
          <div className="admin-kpi-val" style={{ color: '#f87171' }}>
            {filtered.filter((f) => f.riverLevelM >= f.dangerThresholdM).length}
          </div>
          <div className="admin-kpi-foot">Threshold exceedance</div>
        </div>
      </section>

      <div className="admin-filter-bar">
        <input
          type="text"
          className="a-input"
          placeholder="Search basin or country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {['all', 'critical', 'warning', 'normal'].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSeverityFilter(s)}
            className={`a-btn ${severityFilter === s ? 'a-btn--cyan' : ''}`}
            style={{ textTransform: 'capitalize' }}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="admin-grid-2">
        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">Flood Extent &amp; Catchment Map</h2>
          </div>
          <GlobalHazardMap
            height={360}
            focusCenter={selected ? [selected.lat, selected.lng] : null}
            markers={filtered.map((f) => ({
              id: f.id,
              category: 'flood',
              categoryLabel: 'Flood Event',
              title: f.name,
              subtitle: `River: ${f.riverLevelM}m (Danger ${f.dangerThresholdM}m) · Rain: ${f.rainfall24hMm}mm`,
              lat: f.lat,
              lng: f.lng,
              severity: f.severity,
              sourceLabel: 'Demo Hydro',
            }))}
          />
        </div>

        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">Historical Flood Activity (6 Months)</h2>
          </div>
          <AdminBarChart
            data={FLOOD_HISTORICAL_SERIES}
            xKey="month"
            height={360}
            bars={[
              { key: 'events', name: 'Flood Events', color: '#38bdf8' },
              { key: 'avgExtentKm2', name: 'Inundated Area (km²)', color: '#06b6d4' },
            ]}
          />
        </div>
      </div>

      <div className="admin-panel" style={{ marginTop: 18 }}>
        <div className="admin-panel-head">
          <h2 className="admin-panel-title">Monitored Flood Events &amp; River Levels</h2>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Basin / Event</th>
                <th>Country</th>
                <th>24h Rainfall</th>
                <th>River Level / Danger</th>
                <th>Extent</th>
                <th>Severity</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((f) => (
                <tr key={f.id} onClick={() => setSelected(f)} style={{ cursor: 'pointer' }}>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{f.id}</td>
                  <td style={{ fontWeight: 600 }}>{f.name}</td>
                  <td>{f.country}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{f.rainfall24hMm} mm</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>
                    {f.riverLevelM} m / <span style={{ color: '#94a3b8' }}>{f.dangerThresholdM} m</span>
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{f.extentKm2} km²</td>
                  <td><span className={`sev-pill sev-${f.severity}`}>{f.severity}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
