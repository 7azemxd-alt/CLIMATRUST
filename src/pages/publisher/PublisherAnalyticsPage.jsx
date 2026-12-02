import React from 'react';
import { Eye, BookOpen, Globe } from 'lucide-react';
import PublisherLayout from '../../layouts/PublisherLayout';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import { AdminBarChart } from '../../components/charts/AdminCharts';
import { useNewsStore } from '../../hooks/useNewsStore';
import { PUBLISHER_READERSHIP_REGIONS } from '../../data/analyticsData';

export default function PublisherAnalyticsPage() {
  const { publishedArticles } = useNewsStore();

  const totalViews = publishedArticles.reduce((s, a) => s + (a.views || 0), 0);
  const topChartData = [...publishedArticles]
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 6)
    .map((a) => ({ title: a.title.slice(0, 20) + '...', views: a.views || 0 }));

  return (
    <PublisherLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Publisher Readership Analytics</h1>
          <p className="admin-page-sub">
            Aggregated article views, reader engagement, and regional interest (privacy-safe: no visitor GPS coordinates or identities).
          </p>
        </div>
        <DataSourceBadge isLive={false} label="Illustrative Demonstration Analytics" />
      </div>

      <section className="admin-kpi-grid">
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Published Article Views</span><Eye size={16} color="var(--ct-accent)" /></div>
          <div className="admin-kpi-val">{totalViews.toLocaleString()}</div>
          <div className="admin-kpi-foot">Simulated cumulative readership</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Average Engagement</span><BookOpen size={16} color="var(--ct-teal)" /></div>
          <div className="admin-kpi-val">4m 42s</div>
          <div className="admin-kpi-foot">Mean article reading duration</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Aggregated Regions</span><Globe size={16} color="#E5A63B" /></div>
          <div className="admin-kpi-val">{PUBLISHER_READERSHIP_REGIONS.length}</div>
          <div className="admin-kpi-foot">Macro-regional aggregation only</div>
        </div>
      </section>

      <div className="admin-grid-equal">
        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">Most-Read Articles</h2>
          </div>
          <AdminBarChart
            data={topChartData}
            xKey="title"
            height={280}
            bars={[{ key: 'views', name: 'Article Views', color: '#43A66C' }]}
          />
        </div>

        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">Aggregated Regional Readership</h2>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Macro Region</th>
                  <th>Readers (Demo)</th>
                  <th>Avg Read Time</th>
                </tr>
              </thead>
              <tbody>
                {PUBLISHER_READERSHIP_REGIONS.map((r) => (
                  <tr key={r.region}>
                    <td style={{ fontWeight: 600 }}>{r.region}</td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{r.readers.toLocaleString()}</td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{r.avgReadTime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </PublisherLayout>
  );
}
