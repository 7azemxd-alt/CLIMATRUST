import React, { useMemo, useState } from 'react';
import { ThermometerSun } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import GlobalHazardMap from '../../components/maps/GlobalHazardMap';
import { AdminMultiLineChart } from '../../components/charts/AdminCharts';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import { DEMO_HEATWAVES, HEATWAVE_COMPARISON_SERIES } from '../../data/hazardsData';

export default function HeatwavesPage() {
  const [minTemp, setMinTemp] = useState(35);
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    return DEMO_HEATWAVES.filter((h) => h.peakTempC >= minTemp);
  }, [minTemp]);

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Heatwaves &amp; Thermal Anomaly Monitoring</h1>
          <p className="admin-page-sub">
            Surface temperature distribution, heatwave duration tracking, and 1991–2020 climatological baseline comparisons.
          </p>
        </div>
        <DataSourceBadge isLive={false} label="Demonstration Thermal Dataset" />
      </div>

      <section className="admin-kpi-grid">
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Active Heatwave Belts</span><ThermometerSun size={16} color="#f59e0b" /></div>
          <div className="admin-kpi-val">{filtered.length}</div>
          <div className="admin-kpi-foot">Threshold: ≥ {minTemp}°C</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Peak Recorded Temp</span></div>
          <div className="admin-kpi-val" style={{ color: '#fbbf24' }}>
            {Math.max(0, ...filtered.map((h) => h.peakTempC)).toFixed(1)}°C
          </div>
          <div className="admin-kpi-foot">Surface air maximum</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Max Duration</span></div>
          <div className="admin-kpi-val">{Math.max(0, ...filtered.map((h) => h.durationDays))} days</div>
          <div className="admin-kpi-foot">Consecutive days above 90th pct</div>
        </div>
      </section>

      <div className="admin-filter-bar">
        <span style={{ fontSize: 12.5, color: '#9cb2d3' }}>Filter Peak Temp:</span>
        {[35, 38, 40].map((t) => (
          <button
            key={t}
            type="button"
            className={`a-btn ${minTemp === t ? 'a-btn--cyan' : ''}`}
            onClick={() => setMinTemp(t)}
          >
            ≥ {t}°C
          </button>
        ))}
      </div>

      <div className="admin-grid-2">
        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">Thermal Anomaly Distribution</h2>
          </div>
          <GlobalHazardMap
            height={350}
            focusCenter={selected ? [selected.lat, selected.lng] : null}
            markers={filtered.map((h) => ({
              id: h.id,
              category: 'heatwave',
              categoryLabel: 'Heatwave',
              title: h.region,
              subtitle: `Peak ${h.peakTempC}°C (${h.baselineAnomalyC}) · ${h.durationDays} days`,
              lat: h.lat,
              lng: h.lng,
              severity: h.severity,
              sourceLabel: 'Demo Thermal',
            }))}
          />
        </div>

        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">Current Spell vs. 1991–2020 Baseline (°C)</h2>
          </div>
          <AdminMultiLineChart
            data={HEATWAVE_COMPARISON_SERIES}
            xKey="day"
            height={350}
            lines={[
              { key: 'current2026', name: '2026 Observed (°C)', color: '#f59e0b' },
              { key: 'avg1991_2020', name: '1991–2020 Normal (°C)', color: '#38bdf8' },
            ]}
          />
        </div>
      </div>

      <div className="admin-panel" style={{ marginTop: 18 }}>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Region</th>
                <th>Country</th>
                <th>Peak Temp</th>
                <th>Baseline Anomaly</th>
                <th>Duration</th>
                <th>Severity</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((h) => (
                <tr key={h.id} onClick={() => setSelected(h)} style={{ cursor: 'pointer' }}>
                  <td style={{ fontWeight: 600 }}>{h.region}</td>
                  <td>{h.country}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', color: '#fbbf24' }}>{h.peakTempC}°C</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{h.baselineAnomalyC}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{h.durationDays} days</td>
                  <td><span className={`sev-pill sev-${h.severity}`}>{h.severity}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
