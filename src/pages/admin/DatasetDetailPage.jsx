import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Database } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import { DATA_CATALOG } from '../../data/hazardsData';

export default function DatasetDetailPage() {
  const { id } = useParams();
  const ds = DATA_CATALOG.find((item) => item.id === id);

  if (!ds) {
    return (
      <AdminLayout>
        <div className="admin-panel" style={{ textAlign: 'center', padding: 48 }}>
          <h2>Dataset Not Found</h2>
          <Link to="/admin/datasets" className="a-btn a-btn--cyan" style={{ marginTop: 12 }}>
            ← Back to Datasets Catalog
          </Link>
        </div>
      </AdminLayout>
    );
  }

  const isLive = ds.status.includes('Live');

  return (
    <AdminLayout>
      <div style={{ marginBottom: 16 }}>
        <Link to="/admin/datasets" className="a-btn">
          <ArrowLeft size={14} />
          <span>Back to Datasets &amp; Metadata</span>
        </Link>
      </div>

      <div className="admin-panel">
        <div className="admin-page-head" style={{ marginBottom: 18 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <Database size={18} color="#06b6d4" />
              <span style={{ fontSize: 12, color: '#38bdf8', fontWeight: 700, textTransform: 'uppercase' }}>
                {ds.category}
              </span>
              <DataSourceBadge isLive={isLive} label={ds.status} />
            </div>
            <h1 className="admin-page-title">{ds.name}</h1>
            <p className="admin-page-sub">{ds.provider}</p>
          </div>

          <a href={ds.sourceUrl} target="_blank" rel="noreferrer" className="a-btn a-btn--primary">
            <span>Official Provider Documentation</span>
            <ExternalLink size={14} />
          </a>
        </div>

        <p style={{ fontSize: 14.5, lineHeight: 1.65, color: '#dbe7f5', marginBottom: 24 }}>{ds.description}</p>

        <div className="admin-kpi-grid" style={{ marginBottom: 0 }}>
          {[
            { label: 'Data Type', val: ds.type },
            { label: 'Format', val: ds.format },
            { label: 'Geographic Coverage', val: ds.coverage },
            { label: 'Update Frequency', val: ds.updateFrequency },
            { label: 'Historical Coverage', val: ds.historicalCoverage },
            { label: 'Last Synchronization', val: ds.lastSync },
          ].map((meta) => (
            <div key={meta.label} className="admin-kpi-card">
              <div className="admin-kpi-top"><span>{meta.label}</span></div>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#f8fafc' }}>{meta.val}</div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
