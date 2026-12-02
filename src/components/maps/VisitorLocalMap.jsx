import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Circle, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useTheme } from '../../hooks/useTheme';

function RecenterMap({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, 10, { animate: true });
    }
  }, [center, map]);
  return null;
}

function createPinIcon(color) {
  return L.divIcon({
    className: 'ct-custom-pin',
    html: `<div style="width:16px;height:16px;border-radius:50%;background:${color};border:3px solid #ffffff;box-shadow:0 2px 8px rgba(0,0,0,0.35);"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });
}

export default function VisitorLocalMap({ location, weather, unit }) {
  const { resolvedTheme } = useTheme();
  const lat = location.approxLat ?? location.lat;
  const lng = location.approxLng ?? location.lng;
  const center = [lat, lng];

  const formatTemp = (c) => (unit === 'F' ? `${Math.round((c * 9) / 5 + 32)}°F` : `${c}°C`);

  const nearbyMarkers = [
    {
      id: 'station-center',
      title: `${location.name} Regional Weather`,
      detail: `${weather.current.condition} · ${formatTemp(weather.current.temperatureC)}`,
      lat,
      lng,
      color: '#075747',
    },
    {
      id: 'station-air',
      title: 'Regional Air Quality Monitor',
      detail: weather.current.usAqi != null ? `US AQI: ${weather.current.usAqi}` : 'Air quality sensor active',
      lat: lat + 0.06,
      lng: lng + 0.08,
      color: '#168C91',
    },
    {
      id: 'station-alert',
      title: weather.alerts?.[0]?.title || 'Local Advisory Zone',
      detail: weather.alerts?.[0]?.description || 'Conditions monitored normally.',
      lat: lat - 0.05,
      lng: lng - 0.07,
      color: weather.alerts?.[0]?.level === 'warning' ? '#E5A63B' : '#43A66C',
    },
  ];

  return (
    <div style={{ height: 340, width: '100%', borderRadius: 16, overflow: 'hidden', border: '1px solid var(--ct-border)' }}>
      <MapContainer center={center} zoom={10} style={{ height: '100%', width: '100%' }} scrollWheelZoom={true}>
        <RecenterMap center={center} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          className={resolvedTheme === 'dark' ? 'ct-dark-osm-tiles' : ''}
        />
        <Circle
          center={center}
          radius={14000}
          pathOptions={{
            color: '#43A66C',
            fillColor: '#43A66C',
            fillOpacity: 0.14,
            weight: 1.5,
          }}
        />
        {nearbyMarkers.map((m) => (
          <Marker key={m.id} position={[m.lat, m.lng]} icon={createPinIcon(m.color)}>
            <Popup>
              <strong>{m.title}</strong>
              <div style={{ marginTop: 4, fontSize: 13 }}>{m.detail}</div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
