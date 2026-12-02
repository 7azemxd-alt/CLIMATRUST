import React, { useState } from 'react';
import { Gauge, Siren, BarChart3, History, CheckCircle2 } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import { AdminAreaChart, AdminBarChart, AdminMultiLineChart } from '../../components/charts/AdminCharts';
import { DEMO_AI_INSIGHTS, FLOOD_HISTORICAL_SERIES, HEATWAVE_COMPARISON_SERIES } from '../../data/hazardsData';

export function RiskAssessmentPage() {
  const [regionFilter, setRegionFilter] = useState('All');
  const regions = ['All', ...DEMO_AI_INSIGHTS.map((i) => i.region)];

  const rows = regionFilter === 'All' ? DEMO_AI_INSIGHTS : DEMO_AI_INSIGHTS.filter((i) => i.region === regionFilter);

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Multi-Hazard Risk Assessment</h1>
          <p className="admin-page-sub">Composite vulnerability, hazard intensity, and exposure scoring across monitored corridors.</p>
        </div>
        <DataSourceBadge isLive={false} label="Demonstration Risk Matrix" />
      </div>

      <div className="admin-filter-bar">
        <select className="a-select" value={regionFilter} onChange={(e) => setRegionFilter(e.target.value)}>
          {regions.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>

      <div className="admin-panel">
        <div className="admin-panel-head">
          <h2 className="admin-panel-title"><Gauge size={16} color="#06b6d4" /> Regional Risk Index (0–100)</h2>
        </div>
        <AdminBarChart
          data={rows.map((r) => ({ region: r.region.split(' ')[0], score: r.riskScore, confidence: r.confidence }))}
          xKey="region"
          bars={[
            { key: 'score', name: 'Composite Risk Score', color: '#f59e0b' },
            { key: 'confidence', name: 'Confidence (%)', color: '#06b6d4' },
          ]}
        />
      </div>

      <div className="admin-panel">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Region</th>
                <th>Classification</th>
                <th>Risk Score</th>
                <th>Assessment Summary</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 600 }}>{r.region}</td>
                  <td><span className={`sev-pill ${r.riskScore >= 80 ? 'sev-critical' : 'sev-warning'}`}>{r.classification}</span></td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{r.riskScore}/100</td>
                  <td style={{ color: '#9cb2d3' }}>{r.summary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

export function EarlyWarningPage() {
  const [alerts, setAlerts] = useState([
    { id: 'EWC-901', title: 'Kelantan Basin Flood Escalation', region: 'Malaysia', level: 'critical', acknowledged: false },
    { id: 'EWC-902', title: 'Extratropical System BOREAS Gale Warning', region: 'North Atlantic / Ireland', level: 'critical', acknowledged: false },
    { id: 'EWC-903', title: 'Gran Chaco Heat & Fire-Weather Watch', region: 'Northern Argentina / Paraguay', level: 'warning', acknowledged: true },
  ]);

  const toggleAck = (id) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, acknowledged: !a.acknowledged } : a)));
  };

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Early Warning Center</h1>
          <p className="admin-page-sub">Operational alert triage, escalation status, and bulletin acknowledgment workflow.</p>
        </div>
        <DataSourceBadge isLive={false} label="Demonstration Dispatch Queue" />
      </div>

      <div style={{ display: 'grid', gap: 14 }}>
        {alerts.map((al) => (
          <div
            key={al.id}
            className="admin-panel"
            style={{
              marginBottom: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 14,
              borderLeft: `4px solid ${al.level === 'critical' ? '#ef4444' : '#f59e0b'}`,
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                <Siren size={16} color={al.level === 'critical' ? '#ef4444' : '#f59e0b'} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: '#9cb2d3' }}>{al.id} · {al.region}</span>
                <span className={`sev-pill sev-${al.level}`}>{al.level}</span>
              </div>
              <div style={{ fontSize: 16, fontWeight: 700 }}>{al.title}</div>
            </div>

            <button
              type="button"
              onClick={() => toggleAck(al.id)}
              className={`a-btn ${al.acknowledged ? '' : 'a-btn--cyan'}`}
            >
              <CheckCircle2 size={14} />
              <span>{al.acknowledged ? 'Acknowledged (Click to Reopen)' : 'Acknowledge Bulletin'}</span>
            </button>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}

export function EnvironmentalAnalyticsPage() {
  const monthlyTelemetry = [
    { month: 'Jul', anomalies: 42, warnings: 19 },
    { month: 'Aug', anomalies: 51, warnings: 24 },
    { month: 'Sep', anomalies: 47, warnings: 22 },
    { month: 'Oct', anomalies: 39, warnings: 17 },
    { month: 'Nov', anomalies: 54, warnings: 26 },
    { month: 'Dec', anomalies: 31, warnings: 15 },
  ];

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Environmental Analytics</h1>
          <p className="admin-page-sub">Cross-domain telemetry trends, anomaly frequency, and seasonal hazard distributions.</p>
        </div>
        <DataSourceBadge isLive={false} label="Demonstration Telemetry Series" />
      </div>

      <div className="admin-grid-equal">
        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title"><BarChart3 size={16} color="#06b6d4" /> Monthly Anomalies vs. Warnings</h2>
          </div>
          <AdminMultiLineChart
            data={monthlyTelemetry}
            xKey="month"
            lines={[
              { key: 'anomalies', name: 'Detected Anomalies', color: '#06b6d4' },
              { key: 'warnings', name: 'Issued Warnings', color: '#f59e0b' },
            ]}
          />
        </div>

        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">Hydrological Extent Trend (km²)</h2>
          </div>
          <AdminAreaChart data={FLOOD_HISTORICAL_SERIES} xKey="month" dataKey="avgExtentKm2" name="Avg Flood Extent (km²)" color="#38bdf8" />
        </div>
      </div>
    </AdminLayout>
  );
}

export function HistoricalDataPage() {
  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Historical Climate &amp; Hazard Archive</h1>
          <p className="admin-page-sub">Long-term baseline comparisons (1991–2020 climatology) and historical event logs.</p>
        </div>
        <DataSourceBadge isLive={false} label="Demonstration Reanalysis Archive" />
      </div>

      <div className="admin-panel">
        <div className="admin-panel-head">
          <h2 className="admin-panel-title"><History size={16} color="#06b6d4" /> Thermal Baseline Comparison (Current vs 1991–2020)</h2>
        </div>
        <AdminMultiLineChart
          data={HEATWAVE_COMPARISON_SERIES}
          xKey="day"
          height={300}
          lines={[
            { key: 'current2026', name: '2026 Observed (°C)', color: '#f59e0b' },
            { key: 'avg1991_2020', name: '1991–2020 Baseline (°C)', color: '#10b981' },
          ]}
        />
      </div>
    </AdminLayout>
  );
}
