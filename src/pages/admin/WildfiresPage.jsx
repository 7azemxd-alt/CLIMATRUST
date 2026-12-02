import React, { useEffect, useMemo, useState } from 'react';
import { Flame, Info, RefreshCw } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import GlobalHazardMap from '../../components/maps/GlobalHazardMap';
import { AdminBarChart } from '../../components/charts/AdminCharts';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import { fetchWildfireIntelligence, FIRMS_INTEGRATION_CONFIG } from '../../services/firmsService';

export default function WildfiresPage() {
  const [data, setData] = useState({ hotspots: [], eonetIsLive: false, eonetLiveCount: 0 });
  const [loading, setLoading] = useState(true);
  const [filterSource, setFilterSource] = useState('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const loadFires = async () => {
    setLoading(true);
    const res = await fetchWildfireIntelligence();
    setData(res);
    setLoading(false);
  };

  useEffect(() => {
    loadFires();
  }, []);

  const filtered = useMemo(() => {
    return data.hotspots.filter((h) => {
      if (filterSource === 'live' && !h.isLiveEonet) return false;
      if (filterSource === 'demo' && h.isLiveEonet) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return h.name.toLowerCase().includes(q) || h.country.toLowerCase().includes(q);
      }
      return true;
    });
  }, [data.hotspots, filterSource, search]);

  const frpChart = filtered
    .filter((h) => h.frpMw != null)
    .map((h) => ({ name: h.name.slice(0, 18), frpMw: h.frpMw }));

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Wildfire &amp; Thermal Hotspot Monitoring</h1>
          <p className="admin-page-sub">
            Active fire coordinates, detection timestamps, Fire Radiative Power (FRP), and satellite observations.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <DataSourceBadge isLive={data.eonetIsLive} label={data.eonetIsLive ? 'NASA EONET Live + Demo VIIRS' : 'Demo VIIRS Mode'} />
          <button type="button" className="a-btn a-btn--cyan" onClick={loadFires} disabled={loading}>
            <RefreshCw size={14} className={loading ? 'spin' : ''} />
            <span>Refresh Fires</span>
          </button>
        </div>
      </div>

      {/* NASA FIRMS Key-Gated Integration Documentation Notice */}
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
          <strong>NASA FIRMS Integration Placeholder:</strong> {FIRMS_INTEGRATION_CONFIG.provider} requires a private{' '}
          <code>MAP_KEY</code>. To avoid exposing secret credentials in frontend code,{' '}
          <code>src/services/firmsService.js</code> is pre-wired for a future backend proxy at{' '}
          <code>{FIRMS_INTEGRATION_CONFIG.proxyPlaceholderEndpoint}</code> and currently pairs live open NASA EONET
          wildfire tracks with clearly labeled demonstration VIIRS FRP hotspots.
        </div>
      </div>

      <section className="admin-kpi-grid">
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Tracked Fire Hotspots</span><Flame size={16} color="#f97316" /></div>
          <div className="admin-kpi-val">{filtered.length}</div>
          <div className="admin-kpi-foot">Combined EONET + Demo VIIRS</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Live NASA EONET Fires</span></div>
          <div className="admin-kpi-val" style={{ color: '#34d399' }}>{data.eonetLiveCount}</div>
          <div className="admin-kpi-foot">Open satellite event tracker</div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-top"><span>Peak Demo FRP</span></div>
          <div className="admin-kpi-val" style={{ color: '#fbbf24' }}>
            {Math.max(0, ...filtered.map((h) => h.frpMw || 0)).toFixed(1)} MW
          </div>
          <div className="admin-kpi-foot">Fire Radiative Power</div>
        </div>
      </section>

      <div className="admin-filter-bar">
        <input
          type="text"
          className="a-input"
          placeholder="Search wildfire name or country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="button" className={`a-btn ${filterSource === 'all' ? 'a-btn--cyan' : ''}`} onClick={() => setFilterSource('all')}>
          All Sources
        </button>
        <button type="button" className={`a-btn ${filterSource === 'live' ? 'a-btn--cyan' : ''}`} onClick={() => setFilterSource('live')}>
          NASA EONET Live Only
        </button>
        <button type="button" className={`a-btn ${filterSource === 'demo' ? 'a-btn--cyan' : ''}`} onClick={() => setFilterSource('demo')}>
          Demo VIIRS Hotspots
        </button>
      </div>

      <div className="admin-grid-2">
        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">Global Wildfire &amp; Thermal Hotspot Map</h2>
          </div>
          <GlobalHazardMap
            height={360}
            focusCenter={selected ? [selected.lat, selected.lng] : null}
            markers={filtered.map((h) => ({
              id: h.id,
              category: 'wildfire',
              categoryLabel: h.isLiveEonet ? 'NASA EONET Wildfire' : 'VIIRS Hotspot (Demo)',
              title: h.name,
              subtitle: `${h.satellite}${h.frpMw ? ` · FRP ${h.frpMw} MW` : ''}`,
              lat: h.lat,
              lng: h.lng,
              severity: h.severity,
              sourceLabel: h.isLiveEonet ? 'EONET Live' : 'Demo VIIRS',
            }))}
          />
        </div>

        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">Fire Radiative Power (MW · Demo VIIRS)</h2>
          </div>
          <AdminBarChart
            data={frpChart.length ? frpChart : [{ name: 'No FRP items', frpMw: 0 }]}
            xKey="name"
            height={360}
            bars={[{ key: 'frpMw', name: 'FRP (MW)', color: '#f97316' }]}
          />
        </div>
      </div>

      <div className="admin-panel" style={{ marginTop: 18 }}>
        <div className="admin-panel-head">
          <h2 className="admin-panel-title">Satellite Fire Detections</h2>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Detection / Event</th>
                <th>Coordinates</th>
                <th>FRP (MW)</th>
                <th>Satellite / Feed</th>
                <th>Confidence</th>
                <th>Detected</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((h) => (
                <tr key={h.id} onClick={() => setSelected(h)} style={{ cursor: 'pointer' }}>
                  <td style={{ fontWeight: 600 }}>{h.name}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                    {h.lat.toFixed(2)}°, {h.lng.toFixed(2)}°
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{h.frpMw != null ? `${h.frpMw} MW` : '—'}</td>
                  <td>
                    <DataSourceBadge isLive={h.isLiveEonet} label={h.satellite} />
                  </td>
                  <td>{h.confidence}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                    {new Date(h.detectedAt).toLocaleString()}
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
