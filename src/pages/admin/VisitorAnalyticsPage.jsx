import React, { useMemo, useState } from 'react';
import { Users, Calendar, Globe2, Eye, ShieldCheck } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import GlobalHazardMap from '../../components/maps/GlobalHazardMap';
import { AdminBarChart, AdminMultiLineChart } from '../../components/charts/AdminCharts';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import {
  VISITOR_SUMMARY_STATS,
  REGIONAL_VISITOR_DISTRIBUTION,
  VISITOR_TIMELINE_SERIES,
  TOP_VIEWED_DASHBOARDS,
  TOP_VIEWED_HAZARDS,
} from '../../data/analyticsData';

export default function VisitorAnalyticsPage() {
  const [dateRange, setDateRange] = useState('30d');
  const [countryFilter, setCountryFilter] = useState('All');

  const kpis = VISITOR_SUMMARY_STATS[dateRange];

  const filteredRegions = useMemo(() => {
    if (countryFilter === 'All') return REGIONAL_VISITOR_DISTRIBUTION;
    return REGIONAL_VISITOR_DISTRIBUTION.filter((r) => r.country === countryFilter);
  }, [countryFilter]);

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Privacy-Aware Visitor &amp; Regional Analytics</h1>
          <p className="admin-page-sub">
            Aggregated regional exploration trends without collecting personal identities, individual histories, or exact GPS coordinates.
          </p>
        </div>
        <DataSourceBadge isLive={false} label="Illustrative Demonstration Analytics" />
      </div>

      {/* Explicit Privacy Guarantee Banner */}
      <div
        className="admin-panel"
        style={{
          borderColor: 'var(--ct-accent)',
          background: 'var(--ct-surface-soft)',
          display: 'flex',
          alignItems: 'flex-start',
          gap: 12,
        }}
      >
        <ShieldCheck size={19} color="var(--ct-accent)" style={{ flexShrink: 0, marginTop: 2 }} />
        <div style={{ fontSize: 13, lineHeight: 1.55 }}>
          <strong>Privacy Architecture Notice:</strong> Visitor locations are aggregated strictly at the country or
          regional level (never exact GPS coordinates or individual user histories). Numbers below are illustrative
          demonstration statistics prepared for future privacy-safe backend telemetry.
        </div>
      </div>

      <div className="admin-filter-bar">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: 'var(--ct-text-muted)' }}>
          <Calendar size={14} /> Date Range:
        </span>
        {[
          { id: '7d', label: 'Last 7 Days' },
          { id: '30d', label: 'Last 30 Days' },
          { id: '90d', label: 'Last 90 Days' },
        ].map((r) => (
          <button key={r.id} type="button" className={`a-btn ${dateRange === r.id ? 'a-btn--cyan' : ''}`} onClick={() => setDateRange(r.id)}>
            {r.label}
          </button>
        ))}

        <select className="a-select" value={countryFilter} onChange={(e) => setCountryFilter(e.target.value)}>
          <option value="All">All Countries / Regions</option>
          {REGIONAL_VISITOR_DISTRIBUTION.map((r) => (
            <option key={r.country} value={r.country}>{r.country}</option>
          ))}
        </select>
      </div>

      <section className="admin-kpi-grid">
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Total Visitors ({dateRange})</span><Users size={16} color="var(--ct-accent)" /></div>
          <div className="admin-kpi-val">{kpis.totalVisitors.toLocaleString()}</div>
          <div className="admin-kpi-foot">Illustrative regional sessions</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Daily Visitors (Avg)</span></div>
          <div className="admin-kpi-val">{kpis.dailyAvg}</div>
          <div className="admin-kpi-foot">Aggregated daily visits</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Weekly Visitors</span></div>
          <div className="admin-kpi-val">{kpis.weeklyVisitors.toLocaleString()}</div>
          <div className="admin-kpi-foot">7-day rolling window</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Monthly Visitors</span></div>
          <div className="admin-kpi-val">{kpis.monthlyVisitors.toLocaleString()}</div>
          <div className="admin-kpi-foot">30-day rolling window</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Returning Visitors</span></div>
          <div className="admin-kpi-val" style={{ color: 'var(--ct-teal)' }}>{kpis.returningRate}</div>
          <div className="admin-kpi-foot">Non-identifying local preference</div>
        </div>
      </section>

      <div className="admin-grid-2">
        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title"><Globe2 size={16} color="var(--ct-accent)" /> Aggregated Regional Visitor Map (Illustrative)</h2>
          </div>
          <GlobalHazardMap
            height={360}
            markers={filteredRegions.map((r) => ({
              id: r.country,
              category: 'weather',
              categoryLabel: r.country,
              title: `${r.country}: ${r.visitors} visitors (Demo)`,
              subtitle: `Region: ${r.regionLabel} · Top interest: ${r.topHazard}`,
              lat: r.lat,
              lng: r.lng,
              radius: Math.max(8, Math.min(18, Math.round(r.visitors / 20))),
              severity: r.visitors >= 200 ? 'warning' : 'normal',
              sourceLabel: 'Aggregated Region Centroid',
            }))}
          />
        </div>

        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">Visitor Activity Over Time (Demo)</h2>
          </div>
          <AdminMultiLineChart
            data={VISITOR_TIMELINE_SERIES}
            xKey="period"
            height={360}
            lines={[
              { key: 'visitors', name: 'Total Regional Visits', color: '#43A66C' },
              { key: 'returning', name: 'Returning Visits', color: '#168C91' },
            ]}
          />
        </div>
      </div>

      <div className="admin-grid-equal" style={{ marginTop: 18 }}>
        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title"><Eye size={16} color="var(--ct-accent)" /> Most-Viewed Dashboards &amp; Hazards</h2>
          </div>
          <AdminBarChart
            data={TOP_VIEWED_DASHBOARDS}
            xKey="name"
            height={250}
            bars={[{ key: 'views', name: 'Views (Demo)', color: '#43A66C' }]}
          />
        </div>

        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">Most-Selected Countries &amp; Hazard Interests</h2>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Country</th>
                  <th>Aggregated Region</th>
                  <th>Visitors (Demo)</th>
                  <th>Top Hazard Interest</th>
                </tr>
              </thead>
              <tbody>
                {filteredRegions.map((r) => (
                  <tr key={r.country}>
                    <td style={{ fontWeight: 700 }}>{r.country}</td>
                    <td>{r.regionLabel}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{r.visitors}</td>
                    <td><span className="sev-pill sev-info">{r.topHazard}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ marginTop: 10, fontSize: 12, color: 'var(--ct-text-muted)' }}>
            Top Hazard Shares: {TOP_VIEWED_HAZARDS.map((h) => `${h.category} (${h.interest}%)`).join(' · ')}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
