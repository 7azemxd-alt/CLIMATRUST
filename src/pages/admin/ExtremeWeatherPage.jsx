import React, { useMemo, useState } from 'react';
import { CloudLightning } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import GlobalHazardMap from '../../components/maps/GlobalHazardMap';
import { AdminBarChart } from '../../components/charts/AdminCharts';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import { DEMO_EXTREME_WEATHER } from '../../data/hazardsData';

export default function ExtremeWeatherPage() {
  const [severityFilter, setSeverityFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    return DEMO_EXTREME_WEATHER.filter((w) => severityFilter === 'all' || w.severity === severityFilter);
  }, [severityFilter]);

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Extreme Weather &amp; Atmospheric Anomalies</h1>
          <p className="admin-page-sub">
            Severe wind corridors, intense precipitation plumes, and temperature anomaly zones.
          </p>
        </div>
        <DataSourceBadge isLive={false} label="Demonstration Meteorological Analysis" />
      </div>

      <section className="admin-kpi-grid">
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Active Severe Systems</span><CloudLightning size={16} color="#a855f7" /></div>
          <div className="admin-kpi-val">{filtered.length}</div>
          <div className="admin-kpi-foot">Monitored regional anomalies</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Peak Wind Speed</span></div>
          <div className="admin-kpi-val" style={{ color: '#f87171' }}>
            {Math.max(0, ...filtered.map((w) => w.maxWindKmh))} km/h
          </div>
          <div className="admin-kpi-foot">Maximum recorded gust corridor</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Peak 24h Rainfall</span></div>
          <div className="admin-kpi-val" style={{ color: '#38bdf8' }}>
            {Math.max(0, ...filtered.map((w) => w.precipMm24h))} mm
          </div>
          <div className="admin-kpi-foot">Orographic moisture plume</div>
        </div>
      </section>

      <div className="admin-filter-bar">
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
            <h2 className="admin-panel-title">Extreme Weather Map</h2>
          </div>
          <GlobalHazardMap
            height={350}
            focusCenter={selected ? [selected.lat, selected.lng] : null}
            markers={filtered.map((w) => ({
              id: w.id,
              category: 'weather',
              categoryLabel: w.type,
              title: w.title,
              subtitle: `${w.region} · Anomaly ${w.tempAnomalyC}`,
              lat: w.lat,
              lng: w.lng,
              severity: w.severity,
              sourceLabel: 'Demo Met',
            }))}
          />
        </div>

        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">Wind &amp; Precipitation Comparison</h2>
          </div>
          <AdminBarChart
            data={filtered.map((w) => ({ region: w.region.split(' ')[0], wind: w.maxWindKmh, precip: w.precipMm24h }))}
            xKey="region"
            height={350}
            bars={[
              { key: 'wind', name: 'Max Wind (km/h)', color: '#a855f7' },
              { key: 'precip', name: '24h Rain (mm)', color: '#38bdf8' },
            ]}
          />
        </div>
      </div>

      <div className="admin-panel" style={{ marginTop: 18 }}>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Type</th>
                <th>Region</th>
                <th>Temp Anomaly</th>
                <th>Max Wind</th>
                <th>24h Precip</th>
                <th>Severity</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((w) => (
                <tr key={w.id} onClick={() => setSelected(w)} style={{ cursor: 'pointer' }}>
                  <td style={{ fontWeight: 600 }}>{w.title}</td>
                  <td>{w.type}</td>
                  <td>{w.region}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{w.tempAnomalyC}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{w.maxWindKmh} km/h</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{w.precipMm24h} mm</td>
                  <td><span className={`sev-pill sev-${w.severity}`}>{w.severity}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
