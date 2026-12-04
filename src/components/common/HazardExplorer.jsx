import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Waves,
  Flame,
  Activity,
  CloudLightning,
  ThermometerSun,
  Wind,
  ShieldCheck,
  Database,
  ArrowRight,
} from 'lucide-react';
import { HAZARD_CATEGORIES, preloadHazardImages } from '../../data/hazardConfig';

const ICONS = {
  Waves,
  Flame,
  Activity,
  CloudLightning,
  ThermometerSun,
  Wind,
};

export default function HazardExplorer({
  activeHazardId = 'floods',
  onSelectHazard,
  hazardCounts = {},
  showAdminLinks = false,
}) {
  useEffect(() => {
    preloadHazardImages();
  }, []);

  const current = HAZARD_CATEGORIES.find((h) => h.id === activeHazardId) || HAZARD_CATEGORIES[0];
  const ActiveIcon = ICONS[current.iconName] || Waves;

  return (
    <section className="ct-hazard-stage" aria-label="Dynamic Regional Hazard Explorer">
      {/* Stacked Crossfading Hazard Photographs */}
      {HAZARD_CATEGORIES.map((h) => (
        <div
          key={h.id}
          className={`ct-hazard-bg-layer ${h.id === current.id ? 'active' : ''}`}
          style={{ backgroundImage: `url(${h.bgImage})` }}
          aria-hidden="true"
        />
      ))}

      <div className="ct-hazard-scrim" aria-hidden="true" />

      <div className="ct-hazard-content">
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
            <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.09em', textTransform: 'uppercase', color: '#DCEFE3' }}>
              Arab League 6-Hazard Monitoring System
            </span>
            <span className="data-badge data-badge--info" style={{ background: 'rgba(7,21,18,0.65)', color: '#DCEFE3', borderColor: 'rgba(220,239,227,0.3)' }}>
              22 Monitored Arab Countries
            </span>
          </div>

          <div className="ct-hazard-tabs" role="tablist" aria-label="Select hazard category">
            {HAZARD_CATEGORIES.map((h) => {
              const Icon = ICONS[h.iconName] || Waves;
              const active = h.id === current.id;
              return (
                <button
                  key={h.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectHazard && onSelectHazard(h)}
                  className={`ct-hazard-tab ${active ? 'active' : ''}`}
                >
                  <Icon size={15} />
                  <span>{h.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ maxWidth: 820 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: 'rgba(67, 166, 108, 0.24)',
                border: '1px solid rgba(220, 239, 227, 0.4)',
                display: 'grid',
                placeItems: 'center',
                color: '#DCEFE3',
              }}
            >
              <ActiveIcon size={23} />
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', margin: 0, color: '#FFFFFF' }}>
              {current.name} Intelligence
            </h2>
          </div>

          <p style={{ fontSize: 15, lineHeight: 1.6, color: '#DCEFE3', margin: 0 }}>
            {current.description}
          </p>
        </div>

        <div className="ct-hazard-glass-grid">
          <div className="ct-hazard-glass-box">
            <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#83A98B', fontWeight: 700 }}>
              Active Tracked Events (Region)
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 22, fontWeight: 700, marginTop: 4, color: '#FFFFFF' }}>
              {hazardCounts[current.key] ?? 'Active'}
            </div>
            <div style={{ fontSize: 12, color: '#DCEFE3', marginTop: 2 }}>{current.monitoringScope}</div>
          </div>

          <div className="ct-hazard-glass-box">
            <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#83A98B', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 5 }}>
              <Database size={12} /> Connected Sources
            </div>
            <div style={{ fontSize: 13, color: '#F5F8F5', marginTop: 6, lineHeight: 1.45 }}>
              {current.dataSources}
            </div>
          </div>

          <div className="ct-hazard-glass-box" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 8 }}>
            <div>
              <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#83A98B', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 5 }}>
                <ShieldCheck size={12} /> Public Safety Guidance
              </div>
              <div style={{ fontSize: 12.5, color: '#F5F8F5', marginTop: 5, lineHeight: 1.45 }}>
                {current.safetyGuidance}
              </div>
            </div>
            {showAdminLinks && (
              <Link to={current.route} style={{ fontSize: 12.5, fontWeight: 700, color: '#86efac', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span>Open {current.name} Console</span>
                <ArrowRight size={13} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
