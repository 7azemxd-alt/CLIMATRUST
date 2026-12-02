import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Database, ExternalLink, ArrowRight, Search } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import { DATA_CATALOG } from '../../data/hazardsData';

const TYPE_FILTERS = [
  'All',
  'Live / Near-real-time',
  'Historical',
  'Forecast',
  'Satellite',
  'Environmental Observations',
];

export default function DatasetsPage() {
  const [typeFilter, setTypeFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return DATA_CATALOG.filter((ds) => {
      if (typeFilter !== 'All' && !ds.subTypes.includes(typeFilter) && ds.type !== typeFilter) {
        return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          ds.name.toLowerCase().includes(q) ||
          ds.provider.toLowerCase().includes(q) ||
          ds.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [typeFilter, search]);

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Datasets &amp; Metadata Catalog</h1>
          <p className="admin-page-sub">
            Comprehensive registry of live open APIs, satellite feeds, historical reanalysis archives, and integration placeholders.
          </p>
        </div>
        <span className="data-badge data-badge--info">
          <Database size={12} />
          <span>{filtered.length} Datasets Listed</span>
        </span>
      </div>

      <div className="admin-filter-bar">
        <div style={{ position: 'relative', flex: '1 1 240px', maxWidth: 320 }}>
          <Search size={14} style={{ position: 'absolute', left: 10, top: 10, color: '#64748b' }} />
          <input
            type="text"
            className="a-input"
            style={{ width: '100%', paddingLeft: 32 }}
            placeholder="Search dataset, provider, hazard..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {TYPE_FILTERS.map((tf) => (
          <button
            key={tf}
            type="button"
            onClick={() => setTypeFilter(tf)}
            className={`a-btn ${typeFilter === tf ? 'a-btn--cyan' : ''}`}
          >
            {tf}
          </button>
        ))}
      </div>

      <div className="admin-panel">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Dataset Name</th>
                <th>Provider</th>
                <th>Hazard Category</th>
                <th>Data Type</th>
                <th>Format</th>
                <th>Coverage</th>
                <th>Update Freq.</th>
                <th>Historical</th>
                <th>Last Sync</th>
                <th>Status</th>
                <th>Source &amp; Details</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((ds) => {
                const isLive = ds.status.includes('Live');
                return (
                  <tr key={ds.id}>
                    <td style={{ fontWeight: 700, minWidth: 200 }}>
                      <Link to={`/admin/datasets/${ds.id}`} style={{ color: '#67e8f9' }}>
                        {ds.name}
                      </Link>
                    </td>
                    <td style={{ minWidth: 160 }}>{ds.provider}</td>
                    <td>{ds.category}</td>
                    <td><span className="sev-pill sev-info">{ds.type}</span></td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{ds.format}</td>
                    <td>{ds.coverage}</td>
                    <td>{ds.updateFrequency}</td>
                    <td>{ds.historicalCoverage}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{ds.lastSync}</td>
                    <td>
                      <DataSourceBadge isLive={isLive} label={ds.status} />
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <Link to={`/admin/datasets/${ds.id}`} className="a-btn a-btn--cyan" style={{ padding: '5px 9px' }}>
                          <span>Inspect</span>
                          <ArrowRight size={12} />
                        </Link>
                        <a href={ds.sourceUrl} target="_blank" rel="noreferrer" className="a-btn" style={{ padding: '5px 9px' }} title="External Source URL">
                          <ExternalLink size={12} />
                        </a>
                      </div>
                    </td>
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
