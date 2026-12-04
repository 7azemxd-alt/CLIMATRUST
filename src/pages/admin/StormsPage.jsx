import React, { useMemo, useState } from 'react';
import { Wind } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import GlobalHazardMap from '../../components/maps/GlobalHazardMap';
import { AdminBarChart } from '../../components/charts/AdminCharts';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import { DEMO_STORMS } from '../../data/hazardsData';

export default function StormsPage() {
  const [basinFilter, setBasinFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    if (basinFilter === 'All') return DEMO_STORMS;
    return DEMO_STORMS.filter((s) => s.basin.toLowerCase().includes(basinFilter.toLowerCase()));
  }, [basinFilter]);

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Storms &amp; Cyclones Tracking</h1>
          <p className="admin-page-sub">
            Active storm track vectors, sustained wind speeds, central barometric pressure, and official agency outlooks.
          </p>
        </div>
        <DataSourceBadge isLive={false} label="Demonstration Storm Track Feed" />
      </div>

      <section className="admin-kpi-grid">
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Tracked Storm Systems</span><Wind size={16} color="#06b6d4" /></div>
          <div className="admin-kpi-val">{filtered.length}</div>
          <div className="admin-kpi-foot">Active baroclinic &amp; tropical lows</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Max Sustained Wind</span></div>
          <div className="admin-kpi-val" style={{ color: '#f87171' }}>
            {Math.max(0, ...filtered.map((s) => s.windKmh))} km/h
          </div>
          <div className="admin-kpi-foot">Peak core winds</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Lowest Central Pressure</span></div>
          <div className="admin-kpi-val" style={{ color: '#38bdf8' }}>
            {Math.min(...filtered.map((s) => s.pressureHpa))} hPa
          </div>
          <div className="admin-kpi-foot">Deepest cyclonic core</div>
        </div>
      </section>

      <div className="admin-filter-bar">
        {['All', 'Arabian Sea', 'Eastern Mediterranean'].map((b) => (
          <button
            key={b}
            type="button"
            onClick={() => setBasinFilter(b)}
            className={`a-btn ${basinFilter === b ? 'a-btn--cyan' : ''}`}
          >
            {b}
          </button>
        ))}
      </div>

      <div className="admin-grid-2">
        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">Storm Tracks &amp; Core Positions</h2>
          </div>
          <GlobalHazardMap
            height={360}
            focusCenter={selected ? [selected.lat, selected.lng] : null}
            tracks={filtered.map((s) => ({ id: s.id, positions: s.track, color: '#06b6d4' }))}
            markers={filtered.map((s) => ({
              id: s.id,
              category: 'storm',
              categoryLabel: s.category,
              title: s.name,
              subtitle: `${s.windKmh} km/h · ${s.pressureHpa} hPa · ${s.movement}`,
              lat: s.lat,
              lng: s.lng,
              severity: s.severity,
              sourceLabel: 'Demo Storm',
            }))}
          />
        </div>

        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">Wind Speed (km/h) &amp; Pressure (hPa)</h2>
          </div>
          <AdminBarChart
            data={filtered.map((s) => ({ name: s.name, windKmh: s.windKmh, pressureDrop: 1013 - s.pressureHpa }))}
            xKey="name"
            height={360}
            bars={[
              { key: 'windKmh', name: 'Sustained Wind (km/h)', color: '#06b6d4' },
              { key: 'pressureDrop', name: 'Pressure Deficit (hPa below 1013)', color: '#f59e0b' },
            ]}
          />
        </div>
      </div>

      <div className="admin-panel" style={{ marginTop: 18 }}>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>System</th>
                <th>Basin</th>
                <th>Category</th>
                <th>Wind</th>
                <th>Pressure</th>
                <th>Official Forecast Outlook</th>
                <th>Severity</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id} onClick={() => setSelected(s)} style={{ cursor: 'pointer' }}>
                  <td style={{ fontWeight: 600 }}>{s.name}</td>
                  <td>{s.basin}</td>
                  <td>{s.category}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{s.windKmh} km/h</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{s.pressureHpa} hPa</td>
                  <td style={{ maxWidth: 320, color: '#9cb2d3' }}>{s.forecastNote}</td>
                  <td><span className={`sev-pill sev-${s.severity}`}>{s.severity}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
