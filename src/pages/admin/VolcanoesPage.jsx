import React, { useMemo, useState } from 'react';
import { Mountain } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import GlobalHazardMap from '../../components/maps/GlobalHazardMap';
import { AdminBarChart } from '../../components/charts/AdminCharts';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import { DEMO_VOLCANOES } from '../../data/hazardsData';

export default function VolcanoesPage() {
  const [alertFilter, setAlertFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    if (alertFilter === 'All') return DEMO_VOLCANOES;
    return DEMO_VOLCANOES.filter((v) => v.alertLevel.toLowerCase().includes(alertFilter.toLowerCase()));
  }, [alertFilter]);

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Volcanic Activity &amp; Aviation Advisories</h1>
          <p className="admin-page-sub">
            Volcano coordinates, eruption activity reports, VAAC aviation alert levels, and historical eruption notes.
          </p>
        </div>
        <DataSourceBadge isLive={false} label="Demonstration Volcanology Log" />
      </div>

      <section className="admin-kpi-grid">
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Monitored Active Volcanoes</span><Mountain size={16} color="#fb7185" /></div>
          <div className="admin-kpi-val">{filtered.length}</div>
          <div className="admin-kpi-foot">Observatory &amp; VAAC bulletins</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Orange Aviation Alerts</span></div>
          <div className="admin-kpi-val" style={{ color: '#fbbf24' }}>
            {filtered.filter((v) => v.alertLevel.toLowerCase().includes('orange')).length}
          </div>
          <div className="admin-kpi-foot">Elevated ash/plume watch</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Highest Summit</span></div>
          <div className="admin-kpi-val">{Math.max(0, ...filtered.map((v) => v.elevationM))} m</div>
          <div className="admin-kpi-foot">Above sea level</div>
        </div>
      </section>

      <div className="admin-filter-bar">
        {['All', 'Orange', 'Yellow', 'Watch'].map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => setAlertFilter(a)}
            className={`a-btn ${alertFilter === a ? 'a-btn--cyan' : ''}`}
          >
            {a === 'All' ? 'All Alert Levels' : `${a} Level`}
          </button>
        ))}
      </div>

      <div className="admin-grid-2">
        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">Global Volcano Locations</h2>
          </div>
          <GlobalHazardMap
            height={350}
            focusCenter={selected ? [selected.lat, selected.lng] : null}
            markers={filtered.map((v) => ({
              id: v.id,
              category: 'volcano',
              categoryLabel: v.alertLevel,
              title: `${v.name} (${v.country})`,
              subtitle: v.activitySummary,
              lat: v.lat,
              lng: v.lng,
              severity: v.severity,
              sourceLabel: 'Demo GVP',
            }))}
          />
        </div>

        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">Summit Elevation Profile (m)</h2>
          </div>
          <AdminBarChart
            data={filtered.map((v) => ({ name: v.name, elevationM: v.elevationM }))}
            xKey="name"
            height={350}
            bars={[{ key: 'elevationM', name: 'Elevation (m)', color: '#fb7185' }]}
          />
        </div>
      </div>

      <div className="admin-panel" style={{ marginTop: 18 }}>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Volcano</th>
                <th>Country</th>
                <th>Alert Level</th>
                <th>Current Activity</th>
                <th>Historical Context</th>
                <th>Last Report</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => (
                <tr key={v.id} onClick={() => setSelected(v)} style={{ cursor: 'pointer' }}>
                  <td style={{ fontWeight: 600 }}>{v.name}</td>
                  <td>{v.country}</td>
                  <td><span className={`sev-pill sev-${v.severity}`}>{v.alertLevel}</span></td>
                  <td style={{ maxWidth: 280 }}>{v.activitySummary}</td>
                  <td style={{ maxWidth: 240, color: '#9cb2d3' }}>{v.historicalNote}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{v.lastReport}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
