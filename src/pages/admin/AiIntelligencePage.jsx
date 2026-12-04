import React, { useMemo, useState } from 'react';
import { BrainCircuit, Sparkles, Info, FileDown } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import { AdminBarChart } from '../../components/charts/AdminCharts';
import { DEMO_AI_INSIGHTS } from '../../data/hazardsData';

const MODULES = [
  'All Modules',
  'Anomaly Detection',
  'Environmental Risk Assessment',
  'Predictive Analytics',
  'Historical Pattern Analysis',
];

export default function AiIntelligencePage() {
  const [selectedModule, setSelectedModule] = useState('All Modules');
  const [generatedReport, setGeneratedReport] = useState(null);

  const filtered = useMemo(() => {
    if (selectedModule === 'All Modules') return DEMO_AI_INSIGHTS;
    return DEMO_AI_INSIGHTS.filter((i) => i.module === selectedModule);
  }, [selectedModule]);

  const handleGenerateBrief = () => {
    setGeneratedReport({
      generatedAt: new Date().toISOString(),
      title: 'CLIMATRUST Arab Region Multi-Hazard AI Synthesis (Demonstration Output)',
      bullets: [
        'Primary Anomaly: Arabian Sea & Dhofar coastal moisture anomaly remains 2.6 sigma above climatology (Score 86/100, Confidence 90%).',
        'Hydrological Escalation: Khartoum & Blue Nile floodplain saturation triggers Critical Riverbank Readiness (Score 88/100).',
        'Fire-Weather Outlook: Kabylie & Rif vapor pressure deficit warrants 72-hour wildfire watch (Score 74/100).',
        'Disclaimer: Results shown here are pre-computed demonstration outputs illustrating frontend AI reporting workflows across the 22 Arab countries.',
      ],
    });
  };

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">AI Intelligence Center</h1>
          <p className="admin-page-sub">
            Visual demonstration of Anomaly Detection, Risk Assessment, Predictive Analytics, Historical Pattern Analysis, and AI-Generated Reports.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <DataSourceBadge isLive={false} label="Demonstration AI Results (No Live ML Model)" />
          <button type="button" className="a-btn a-btn--primary" onClick={handleGenerateBrief}>
            <Sparkles size={14} />
            <span>Generate AI Brief (Demo)</span>
          </button>
        </div>
      </div>

      {/* Explicit Transparency Banner */}
      <div
        className="admin-panel"
        style={{
          borderColor: 'rgba(245, 158, 11, 0.4)',
          background: 'rgba(245, 158, 11, 0.08)',
          display: 'flex',
          alignItems: 'flex-start',
          gap: 12,
        }}
      >
        <Info size={18} color="#fbbf24" style={{ flexShrink: 0, marginTop: 2 }} />
        <div style={{ fontSize: 13, color: '#fde68a', lineHeight: 1.55 }}>
          <strong>Demonstration Mode Notice:</strong> All risk scores, classifications, and model confidence values in
          this AI Intelligence Center are clearly labeled frontend demonstration results designed for future backend ML
          pipeline integration. No live machine learning inference is executing in the browser.
        </div>
      </div>

      <div className="admin-filter-bar">
        {MODULES.map((mod) => (
          <button
            key={mod}
            type="button"
            onClick={() => setSelectedModule(mod)}
            className={`a-btn ${selectedModule === mod ? 'a-btn--cyan' : ''}`}
          >
            {mod}
          </button>
        ))}
      </div>

      {generatedReport && (
        <div className="admin-panel" style={{ borderColor: 'rgba(6, 182, 212, 0.5)', background: 'rgba(6, 182, 212, 0.08)' }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">
              <FileDown size={16} color="#22d3ee" />
              <span>{generatedReport.title}</span>
            </h2>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: '#9cb2d3' }}>
              {generatedReport.generatedAt}
            </span>
          </div>
          <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.7, color: '#e2e8f0', fontSize: 13.5 }}>
            {generatedReport.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="admin-grid-2">
        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">
              <BrainCircuit size={16} color="#06b6d4" />
              <span>Risk Score &amp; Model Confidence (Demo)</span>
            </h2>
          </div>
          <AdminBarChart
            data={filtered.map((i) => ({
              region: i.region.split(' ')[0],
              riskScore: i.riskScore,
              confidence: i.confidence,
            }))}
            xKey="region"
            height={300}
            bars={[
              { key: 'riskScore', name: 'Risk Score (0–100)', color: '#ef4444' },
              { key: 'confidence', name: 'Model Confidence (%)', color: '#06b6d4' },
            ]}
          />
        </div>

        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">AI Intelligence Capabilities</h2>
          </div>
          <div style={{ display: 'grid', gap: 10 }}>
            {[
              { name: 'Anomaly Detection', desc: 'Flags multi-sigma atmospheric, thermal, and hydrological deviations.' },
              { name: 'Environmental Risk Assessment', desc: 'Combines hazard intensity with regional exposure & saturation baselines.' },
              { name: 'Predictive Analytics', desc: 'Synthesizes 7-day meteorological ensemble spread into readiness tiers.' },
              { name: 'Historical Pattern Analysis', desc: 'Matches current synoptic signatures against 30-year reanalysis analogs.' },
              { name: 'AI-Generated Reports', desc: 'Compiles structured executive briefings ready for emergency coordinators.' },
            ].map((cap) => (
              <div key={cap.name} style={{ padding: '10px 12px', borderRadius: 9, background: '#0b1322', border: '1px solid #1e2d4a' }}>
                <div style={{ fontWeight: 700, fontSize: 13.5, color: '#67e8f9' }}>{cap.name}</div>
                <div style={{ fontSize: 12.5, color: '#9cb2d3', marginTop: 2 }}>{cap.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="admin-panel" style={{ marginTop: 18 }}>
        <div className="admin-panel-head">
          <h2 className="admin-panel-title">AI Analysis Output Ledger (Demonstration Results)</h2>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Module</th>
                <th>Geographic Location</th>
                <th>Risk Score</th>
                <th>Classification</th>
                <th>Confidence</th>
                <th>Data Sources</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td style={{ fontWeight: 600, color: '#67e8f9' }}>{item.module}</td>
                  <td>
                    <div style={{ fontWeight: 600 }}>{item.region}</div>
                    <div style={{ fontSize: 11.5, color: '#8aa0c2' }}>{item.summary}</div>
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: item.riskScore >= 80 ? '#f87171' : '#fbbf24' }}>
                    {item.riskScore}/100
                  </td>
                  <td>
                    <span className={`sev-pill ${item.riskScore >= 80 ? 'sev-critical' : item.riskScore >= 60 ? 'sev-warning' : 'sev-normal'}`}>
                      {item.classification}
                    </span>
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{item.confidence}%</td>
                  <td style={{ fontSize: 12, color: '#9cb2d3' }}>{item.dataSources}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5 }}>
                    {new Date(item.timestamp).toISOString().replace('T', ' ').slice(0, 16)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
