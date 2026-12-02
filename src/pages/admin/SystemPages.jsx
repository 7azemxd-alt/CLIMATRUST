import React, { useState } from 'react';
import { Server, FileText, Settings, Download, CheckCircle2 } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import ThemeSelector from '../../components/common/ThemeSelector';
import { DATA_SOURCES_REGISTRY } from '../../data/hazardsData';

export function DataSourcesPage() {
  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Connected Data Sources &amp; API Pipeline</h1>
          <p className="admin-page-sub">
            Live public API integrations running directly from the frontend alongside documented backend-proxy placeholders.
          </p>
        </div>
      </div>

      <div className="admin-panel">
        <div className="admin-panel-head">
          <h2 className="admin-panel-title"><Server size={16} color="#06b6d4" /> Data Source Registry</h2>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Source</th>
                <th>Endpoint</th>
                <th>Auth Requirement</th>
                <th>Integration Mode</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {DATA_SOURCES_REGISTRY.map((src) => {
                const isLive = src.status.includes('Live');
                return (
                  <tr key={src.id}>
                    <td style={{ fontWeight: 700 }}>{src.name}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: '#9cb2d3' }}>{src.endpoint}</td>
                    <td>{src.auth}</td>
                    <td>{src.integrationMode}</td>
                    <td><DataSourceBadge isLive={isLive} label={src.status} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

export function ReportsPage() {
  const [downloadedId, setDownloadedId] = useState('');

  const reports = [
    { id: 'RPT-2026-12-A', title: 'Global Multi-Hazard Daily Situation Brief', date: '2026-12-02', scope: 'Global · All 7 Hazard Domains' },
    { id: 'RPT-2026-12-B', title: 'North Atlantic Storm & Coastal Surge Assessment', date: '2026-12-02', scope: 'Western Europe & Atlantic' },
    { id: 'RPT-2026-11-C', title: 'Southeast Asia Monsoon Flood Readiness Review', date: '2026-11-30', scope: 'Malay & Mekong Basins' },
  ];

  const handleDownloadJson = (rpt) => {
    const payload = JSON.stringify({ ...rpt, generatedBy: 'CLIMATRUST Frontend Demo', exportedAt: new Date().toISOString() }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${rpt.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setDownloadedId(rpt.id);
  };

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Operational Reports &amp; Exports</h1>
          <p className="admin-page-sub">Download structured demonstration situational briefs in JSON format.</p>
        </div>
        <DataSourceBadge isLive={false} label="Demonstration Report Archive" />
      </div>

      <div style={{ display: 'grid', gap: 14 }}>
        {reports.map((r) => (
          <div
            key={r.id}
            className="admin-panel"
            style={{ marginBottom: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: '#38bdf8' }}>{r.id} · {r.date}</div>
              <div style={{ fontSize: 16, fontWeight: 700, margin: '4px 0' }}>{r.title}</div>
              <div style={{ fontSize: 13, color: '#9cb2d3' }}>Scope: {r.scope}</div>
            </div>
            <button type="button" className="a-btn a-btn--cyan" onClick={() => handleDownloadJson(r)}>
              <Download size={14} />
              <span>{downloadedId === r.id ? 'Exported JSON' : 'Export Brief (JSON)'}</span>
            </button>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}

export function SettingsPage() {
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [unit, setUnit] = useState('metric');
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Portal Preferences &amp; Telemetry Settings</h1>
          <p className="admin-page-sub">Configure frontend display units, polling preferences, and demonstration defaults.</p>
        </div>
      </div>

      <form className="admin-panel" onSubmit={handleSave} style={{ maxWidth: 640 }}>
        <div className="admin-panel-head">
          <h2 className="admin-panel-title"><Settings size={16} color="#06b6d4" /> Workspace Configuration</h2>
        </div>

        <div style={{ display: 'grid', gap: 16 }}>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8, color: 'var(--ct-text-secondary)' }}>
              Theme Mode &amp; Local Time Schedule
            </label>
            <ThemeSelector />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6, color: 'var(--ct-text-secondary)' }}>
              Measurement System
            </label>
            <select className="a-select" value={unit} onChange={(e) => setUnit(e.target.value)}>
              <option value="metric">Metric (°C, km/h, mm, km)</option>
              <option value="imperial">Imperial (°F, mph, in, mi)</option>
            </select>
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13.5, cursor: 'pointer' }}>
            <input type="checkbox" checked={autoRefresh} onChange={(e) => setAutoRefresh(e.target.checked)} />
            <span>Enable automatic sync indicator for public USGS &amp; NASA EONET feeds</span>
          </label>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button type="submit" className="a-btn a-btn--primary">Save Preferences</button>
            {saved && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#34d399', fontSize: 13 }}>
                <CheckCircle2 size={15} /> Settings updated locally
              </span>
            )}
          </div>
        </div>
      </form>
    </AdminLayout>
  );
}
