import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, Polyline, useMap } from 'react-leaflet';
import { useTheme } from '../../hooks/useTheme';

const TILE_LAYERS = {
  dark: {
    label: 'Dark Telemetry',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
    className: 'ct-dark-osm-tiles',
  },
  terrain: {
    label: 'Topographic',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
    className: '',
  },
  satellite: {
    label: 'Satellite Imagery',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
    className: '',
  },
};

export const HAZARD_COLORS = {
  flood: '#168C91',
  wildfire: '#E5A63B',
  earthquake: '#dc2626',
  weather: '#43A66C',
  heatwave: '#E5A63B',
  storm: '#168C91',
  volcano: '#dc2626',
};

function MapFocusUpdater({ focusCenter, focusZoom }) {
  const map = useMap();
  useEffect(() => {
    if (focusCenter) {
      map.flyTo(focusCenter, focusZoom || 5, { duration: 0.8 });
    }
  }, [focusCenter, focusZoom, map]);
  return null;
}

export default function GlobalHazardMap({
  markers = [],
  tracks = [],
  height = 460,
  center = [20, 10],
  zoom = 2,
  focusCenter = null,
  focusZoom = 5,
  onSelectEvent,
}) {
  const { resolvedTheme } = useTheme();
  const [baseLayer, setBaseLayer] = useState(resolvedTheme === 'dark' ? 'dark' : 'terrain');

  useEffect(() => {
    setBaseLayer((prev) => {
      if (prev === 'satellite') return prev;
      return resolvedTheme === 'dark' ? 'dark' : 'terrain';
    });
  }, [resolvedTheme]);

  const activeTile = TILE_LAYERS[baseLayer];

  return (
    <div className="admin-map-container" style={{ position: 'relative' }}>
      <div
        style={{
          position: 'absolute',
          top: 12,
          right: 12,
          zIndex: 400,
          display: 'flex',
          gap: 6,
          background: 'var(--ct-topbar-bg)',
          padding: 5,
          borderRadius: 10,
          border: '1px solid var(--ct-border)',
          backdropFilter: 'blur(8px)',
        }}
      >
        {Object.entries(TILE_LAYERS).map(([key, cfg]) => (
          <button
            key={key}
            type="button"
            onClick={() => setBaseLayer(key)}
            className={`a-btn ${baseLayer === key ? 'a-btn--cyan' : ''}`}
            style={{ padding: '5px 10px', fontSize: 11.5 }}
          >
            {cfg.label}
          </button>
        ))}
      </div>

      <div style={{ height, width: '100%', borderRadius: 12, overflow: 'hidden', border: '1px solid var(--ct-border)' }}>
        <MapContainer center={center} zoom={zoom} minZoom={2} style={{ height: '100%', width: '100%' }}>
          <MapFocusUpdater focusCenter={focusCenter} focusZoom={focusZoom} />
          <TileLayer
            key={baseLayer}
            url={activeTile.url}
            attribution={activeTile.attribution}
            className={activeTile.className}
          />

          {tracks.map((tr) => (
            <Polyline
              key={tr.id}
              positions={tr.positions}
              pathOptions={{
                color: tr.color || '#168C91',
                weight: 3,
                dashArray: '6 5',
              }}
            />
          ))}

          {markers.map((m) => {
            const color =
              m.severity === 'critical'
                ? '#dc2626'
                : m.severity === 'warning'
                ? '#E5A63B'
                : HAZARD_COLORS[m.category] || '#43A66C';

            return (
              <CircleMarker
                key={m.id}
                center={[m.lat, m.lng]}
                radius={m.radius || (m.severity === 'critical' ? 9 : 7)}
                pathOptions={{
                  color: '#ffffff',
                  weight: 1.5,
                  fillColor: color,
                  fillOpacity: 0.85,
                }}
                eventHandlers={{
                  click: () => {
                    if (onSelectEvent) onSelectEvent(m);
                  },
                }}
              >
                <Popup>
                  <div style={{ minWidth: 200 }}>
                    <div style={{ fontSize: 11, textTransform: 'uppercase', color: '#43A66C', fontWeight: 700 }}>
                      {m.categoryLabel || m.category}
                    </div>
                    <strong style={{ fontSize: 13.5, display: 'block', margin: '3px 0 6px' }}>{m.title}</strong>
                    {m.subtitle && <div style={{ fontSize: 12, opacity: 0.88, marginBottom: 4 }}>{m.subtitle}</div>}
                    <div style={{ fontSize: 11, opacity: 0.72 }}>
                      {m.lat.toFixed(2)}°, {m.lng.toFixed(2)}° · {m.sourceLabel || 'CLIMATRUST'}
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}
        </MapContainer>
      </div>
    </div>
  );
}
