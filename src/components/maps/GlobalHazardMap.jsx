import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, Polyline, useMap } from 'react-leaflet';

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
  flood: '#38bdf8',
  wildfire: '#f97316',
  earthquake: '#ef4444',
  weather: '#a855f7',
  heatwave: '#f59e0b',
  storm: '#06b6d4',
  volcano: '#fb7185',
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
  const [baseLayer, setBaseLayer] = useState('dark');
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
          background: 'rgba(11, 19, 34, 0.88)',
          padding: 5,
          borderRadius: 10,
          border: '1px solid #263653',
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

      <div style={{ height, width: '100%', borderRadius: 12, overflow: 'hidden', border: '1px solid #1e2d4a' }}>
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
                color: tr.color || '#06b6d4',
                weight: 3,
                dashArray: '6 5',
              }}
            />
          ))}

          {markers.map((m) => {
            const color =
              m.severity === 'critical'
                ? '#ef4444'
                : m.severity === 'warning'
                ? '#f59e0b'
                : HAZARD_COLORS[m.category] || '#10b981';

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
                    <div style={{ fontSize: 11, textTransform: 'uppercase', color: '#38bdf8', fontWeight: 700 }}>
                      {m.categoryLabel || m.category}
                    </div>
                    <strong style={{ fontSize: 13.5, display: 'block', margin: '3px 0 6px' }}>{m.title}</strong>
                    {m.subtitle && <div style={{ fontSize: 12, color: '#cbd5e1', marginBottom: 4 }}>{m.subtitle}</div>}
                    <div style={{ fontSize: 11, color: '#94a3b8' }}>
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
