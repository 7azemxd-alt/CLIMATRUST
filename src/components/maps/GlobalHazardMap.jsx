import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, GeoJSON, CircleMarker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useTheme } from '../../hooks/useTheme';
import arabWorldGeo from '../../data/arabWorldGeo.json';
import { ARAB_COUNTRIES } from '../../data/arabCountries';

const TILE_LAYERS = {
  dark: {
    label: 'Dark Telemetry',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
    className: 'ct-dark-osm-tiles',
  },
  light: {
    label: 'Light Regional',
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
};

const ARAB_WORLD_CENTER = [24.5, 25.0];
const ARAB_WORLD_BOUNDS = [
  [-16.0, -22.0],
  [41.0, 64.0],
];

function MapFocusUpdater({ focusCenter, focusZoom, selectedCountryName }) {
  const map = useMap();

  useEffect(() => {
    if (selectedCountryName) {
      const feature = arabWorldGeo.features.find(
        (f) => f.properties.name.toLowerCase() === selectedCountryName.toLowerCase()
      );
      if (feature) {
        const layer = L.geoJSON(feature);
        const bounds = layer.getBounds();
        if (bounds.isValid()) {
          map.fitBounds(bounds, { padding: [24, 24], maxZoom: 7, animate: true });
          return;
        }
      }
      const countryMeta = ARAB_COUNTRIES.find(
        (c) => c.name.toLowerCase() === selectedCountryName.toLowerCase()
      );
      if (countryMeta) {
        map.flyTo([countryMeta.lat, countryMeta.lng], countryMeta.zoom || 6, { duration: 0.7 });
      }
    }
  }, [selectedCountryName, map]);

  useEffect(() => {
    if (focusCenter) {
      map.flyTo(focusCenter, focusZoom || 6, { duration: 0.7 });
    }
  }, [focusCenter, focusZoom, map]);

  return null;
}

export default function GlobalHazardMap({
  markers = [],
  tracks = [],
  height = 460,
  center = ARAB_WORLD_CENTER,
  zoom = 4,
  focusCenter = null,
  focusZoom = 6,
  selectedCountry = '',
  onSelectCountry,
  onSelectEvent,
}) {
  const { resolvedTheme } = useTheme();
  const [baseLayer, setBaseLayer] = useState(resolvedTheme === 'dark' ? 'dark' : 'light');

  useEffect(() => {
    setBaseLayer((prev) => {
      if (prev === 'satellite') return prev;
      return resolvedTheme === 'dark' ? 'dark' : 'light';
    });
  }, [resolvedTheme]);

  const activeTile = TILE_LAYERS[baseLayer];

  const getCountryStyle = (feature) => {
    const isSelected =
      selectedCountry && feature.properties.name.toLowerCase() === selectedCountry.toLowerCase();

    if (resolvedTheme === 'dark') {
      return {
        fillColor: isSelected ? '#43A66C' : '#123D32',
        weight: isSelected ? 2.5 : 1.2,
        opacity: 1,
        color: isSelected ? '#F5F8F5' : '#168C91',
        fillOpacity: isSelected ? 0.42 : 0.22,
      };
    }

    return {
      fillColor: isSelected ? '#168C91' : '#DCEFE3',
      weight: isSelected ? 2.5 : 1.2,
      opacity: 1,
      color: isSelected ? '#071512' : '#075747',
      fillOpacity: isSelected ? 0.38 : 0.25,
    };
  };

  const onEachCountry = (feature, layer) => {
    const name = feature.properties?.name;
    layer.bindTooltip(`${name} (${feature.properties?.capital})`, { sticky: true });
    layer.on({
      click: () => {
        if (onSelectCountry) {
          onSelectCountry(name === selectedCountry ? '' : name);
        }
      },
    });
  };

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
        <MapContainer
          center={center}
          zoom={zoom}
          minZoom={3}
          maxZoom={11}
          maxBounds={ARAB_WORLD_BOUNDS}
          style={{ height: '100%', width: '100%' }}
        >
          <MapFocusUpdater
            focusCenter={focusCenter}
            focusZoom={focusZoom}
            selectedCountryName={selectedCountry}
          />
          <TileLayer
            key={baseLayer}
            url={activeTile.url}
            attribution={activeTile.attribution}
            className={activeTile.className}
          />

          {/* 22 Arab League Country Boundaries */}
          <GeoJSON
            key={`arab-geo-${resolvedTheme}-${selectedCountry}`}
            data={arabWorldGeo}
            style={getCountryStyle}
            onEachFeature={onEachCountry}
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
                  fillOpacity: 0.88,
                }}
                eventHandlers={{
                  click: () => {
                    if (onSelectEvent) onSelectEvent(m);
                  },
                }}
              >
                <Popup>
                  <div style={{ minWidth: 210 }}>
                    <div style={{ fontSize: 11, textTransform: 'uppercase', color: '#43A66C', fontWeight: 700 }}>
                      {m.categoryLabel || m.category} {m.country ? `· ${m.country}` : ''}
                    </div>
                    <strong style={{ fontSize: 13.5, display: 'block', margin: '3px 0 6px' }}>{m.title}</strong>
                    {m.subtitle && <div style={{ fontSize: 12, opacity: 0.9, marginBottom: 4 }}>{m.subtitle}</div>}
                    <div style={{ fontSize: 11, opacity: 0.72 }}>
                      Status: {m.severity || 'Monitored'} · {m.sourceLabel || 'CLIMATRUST'}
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
